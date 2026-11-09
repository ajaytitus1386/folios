interface Station {
  uuid: string;
  label: string;
  homepage: string;
  fallbackUrl?: string;
}

interface RadioConfig {
  apiBase: string;
  fallbackApiBases: string[];
  stations: Station[];
}

const root = document.querySelector<HTMLElement>("[data-radio-player]");
if (root) {
  initPlayer(root);
}

function initPlayer(player: HTMLElement): void {
  const configElement =
    player.querySelector<HTMLScriptElement>("[data-radio-config]");
  const audio = player.querySelector<HTMLAudioElement>("[data-radio-audio]");
  const toggle = player.querySelector<HTMLButtonElement>("[data-radio-toggle]");
  const toggleLabel = player.querySelector<HTMLElement>(
    "[data-radio-toggle-label]",
  );
  const stationSelect =
    player.querySelector<HTMLSelectElement>("[data-radio-station]");
  const volume = player.querySelector<HTMLInputElement>("[data-radio-volume]");
  const status = player.querySelector<HTMLElement>("[data-radio-status]");
  const home = player.querySelector<HTMLAnchorElement>(".radio-player__home");

  if (
    !configElement ||
    !audio ||
    !toggle ||
    !toggleLabel ||
    !status ||
    !volume
  ) {
    return;
  }

  let config: RadioConfig;
  try {
    config = JSON.parse(configElement.textContent ?? "{}") as RadioConfig;
  } catch {
    setStatus("Radio configuration could not be read.");
    return;
  }

  if (!config.stations?.length) {
    setStatus("No stations configured.");
    return;
  }

  let stationIndex = 0;
  let loading = false;

  const defaultVolume = Number(player.dataset.defaultVolume ?? "0.6");
  audio.volume = Number.isFinite(defaultVolume) ? defaultVolume : 0.6;
  volume.value = String(audio.volume);

  audio.addEventListener("playing", () => {
    loading = false;
    toggleLabel.textContent = "Pause";
    setStatus(`Playing ${currentStation().label}`);
  });

  audio.addEventListener("pause", () => {
    if (!audio.ended) {
      toggleLabel.textContent = "Play";
      setStatus(`Paused ${currentStation().label}`);
    }
  });

  audio.addEventListener("waiting", () => {
    if (!audio.paused) {
      setStatus(`Buffering ${currentStation().label}…`);
    }
  });

  audio.addEventListener("error", () => {
    loading = false;
    toggleLabel.textContent = "Play";
    setStatus(
      "That stream did not respond. Try another station or check the fallback URL.",
    );
  });

  toggle.addEventListener("click", () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    void playCurrent();
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
  });

  stationSelect?.addEventListener("change", () => {
    stationIndex = Number(stationSelect.value) || 0;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    updateHomeLink();
    setStatus(`Selected ${currentStation().label}. Press play.`);
    toggleLabel.textContent = "Play";
  });

  updateHomeLink();

  async function playCurrent(): Promise<void> {
    if (loading) return;
    loading = true;
    toggleLabel!.textContent = "Loading";
    setStatus(`Tuning ${currentStation().label}…`);

    try {
      const url = await resolveStationUrl(currentStation());
      audio!.src = url;
      await audio!.play();
    } catch {
      loading = false;
      toggleLabel!.textContent = "Play";
      setStatus(
        "The station could not be reached. Check the fallback URL or try another station.",
      );
    }
  }

  function currentStation(): Station {
    return config.stations[stationIndex] ?? config.stations[0]!;
  }

  async function resolveStationUrl(station: Station): Promise<string> {
    const bases = [config.apiBase, ...config.fallbackApiBases];
    for (const base of bases) {
      try {
        const response = await fetch(
          `${base.replace(/\/$/, "")}/json/url/${station.uuid}`,
          { signal: AbortSignal.timeout(5000) },
        );
        if (!response.ok) continue;
        const payload = (await response.json()) as { url?: string };
        if (payload.url) return payload.url;
      } catch {
        // Try the next mirror, then the local fallback.
      }
    }

    if (station.fallbackUrl) {
      return station.fallbackUrl;
    }

    throw new Error("No reachable station URL");
  }

  function updateHomeLink(): void {
    if (!home) return;
    const station = currentStation();
    home.href = station.homepage;
    home.hidden = !station.homepage;
  }

  function setStatus(message: string): void {
    status!.textContent = message;
  }
}
