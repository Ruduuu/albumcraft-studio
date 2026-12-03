// Prompt-to-Asset Generator for AlbumCraft Studio
// Supports 100% offline procedural SVG synthesis AND optional local Ollama / BYO-Key LLM SVG generation.

export interface GeneratedAssetResult {
  name: string;
  svg: string;
  width: number;
  height: number;
  mode: 'offline-procedural' | 'ollama' | 'custom-api';
  explanation: string;
}

export interface AssistantConfig {
  provider: 'offline' | 'ollama' | 'openai-compatible';
  ollamaUrl: string;
  ollamaModel: string;
  apiUrl: string;
  apiKey: string;
  apiModel: string;
}

const CONFIG_KEY = 'albumcraft_assistant_config';

export function loadAssistantConfig(): AssistantConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return JSON.parse(raw) as AssistantConfig;
  } catch {
    // ignore
  }
  return {
    provider: 'offline',
    ollamaUrl: 'http://localhost:11434',
    ollamaModel: 'llama3.2',
    apiUrl: 'https://api.openai.com/v1/chat/completions',
    apiKey: '',
    apiModel: 'gpt-4o-mini',
  };
}

export function saveAssistantConfig(cfg: AssistantConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
}

const COLOR_MAP: Record<string, { primary: string; secondary: string; text: string }> = {
  gold: { primary: '#d4af37', secondary: '#f5d061', text: '#1a1008' },
  royal: { primary: '#d4af37', secondary: '#4a148c', text: '#ffffff' },
  crimson: { primary: '#8B0000', secondary: '#d4af37', text: '#f5d061' },
  maroon: { primary: '#5c0a0a', secondary: '#d4af37', text: '#f5d061' },
  red: { primary: '#c62828', secondary: '#ffd54f', text: '#ffffff' },
  pink: { primary: '#ec407a', secondary: '#f8bbd0', text: '#ffffff' },
  blush: { primary: '#f48fb1', secondary: '#fce4ec', text: '#880e4f' },
  rose: { primary: '#e91e63', secondary: '#f8bbd0', text: '#ffffff' },
  teal: { primary: '#00897b', secondary: '#80cbc4', text: '#ffffff' },
  emerald: { primary: '#1b5e20', secondary: '#d4af37', text: '#f5d061' },
  green: { primary: '#2e7d32', secondary: '#a5d6a7', text: '#ffffff' },
  blue: { primary: '#1565c0', secondary: '#90caf9', text: '#ffffff' },
  navy: { primary: '#0d2137', secondary: '#c9a84c', text: '#ffffff' },
  purple: { primary: '#6a1b9a', secondary: '#ce93d8', text: '#ffffff' },
  yellow: { primary: '#ffb300', secondary: '#fff59d', text: '#4a1c00' },
  haldi: { primary: '#ffb300', secondary: '#ff6f00', text: '#4a1c00' },
  orange: { primary: '#ef6c00', secondary: '#ffcc80', text: '#ffffff' },
  pastel: { primary: '#f48fb1', secondary: '#80d8ff', text: '#37474f' },
  sunset: { primary: '#ff7043', secondary: '#ffd54f', text: '#ffffff' },
  black: { primary: '#121212', secondary: '#d4af37', text: '#f5d061' },
  white: { primary: '#ffffff', secondary: '#d4af37', text: '#222222' },
};

function extractColors(prompt: string): { primary: string; secondary: string; text: string } {
  const hexMatches = prompt.match(/#[0-9a-fA-F]{6}/g);
  if (hexMatches && hexMatches.length >= 1) {
    return {
      primary: hexMatches[0],
      secondary: hexMatches[1] || '#f5d061',
      text: '#ffffff',
    };
  }
  const lower = prompt.toLowerCase();
  const matched: Array<{ primary: string; secondary: string; text: string }> = [];
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) matched.push(val);
  }
  if (matched.length >= 2) {
    return { primary: matched[0].primary, secondary: matched[1].primary, text: matched[0].text };
  }
  if (matched.length === 1) return matched[0];
  return COLOR_MAP.gold;
}

function extractLabel(prompt: string): string {
  const quoted = prompt.match(/["']([^"']{2,32})["']/);
  if (quoted) return quoted[1];
  const lower = prompt.toLowerCase();
  if (lower.includes('shubh vivah')) return 'SHUBH VIVAH';
  if (lower.includes('save the date')) return 'Save the Date';
  if (lower.includes('haldi')) return 'HALDI';
  if (lower.includes('mehndi')) return 'MEHNDI';
  if (lower.includes('sangeet')) return 'SANGEET';
  if (lower.includes('birthday')) return 'Happy Birthday!';
  if (lower.includes('baby')) return 'Welcome Little One';
  if (lower.includes('engagement')) return 'Engaged';
  if (lower.includes('wedding')) return 'Forever & Always';
  return 'AlbumCraft';
}

function escapeXml(str: string): string {
  return str.replace(/[<>&'"]/g, (c) =>
    c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === '\'' ? '&apos;' : '&quot;'
  );
}

export function sanitizeSvg(raw: string): string | null {
  const match = raw.match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return null;
  let svg = match[0];
  svg = svg.replace(/<script[\s\S]*?<\/script>/gi, '');
  svg = svg.replace(/\son\w+="[^"]*"/gi, '').replace(/\son\w+='[^']*'/gi, '');
  if (!svg.includes('xmlns=')) {
    svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return svg;
}

export function generateProceduralAsset(prompt: string): GeneratedAssetResult {
  const lower = prompt.toLowerCase();
  const colors = extractColors(prompt);
  const label = escapeXml(extractLabel(prompt));

  // 1. Mandala / Rangoli
  if (lower.includes('mandala') || lower.includes('rangoli')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><circle cx="80" cy="80" r="68" fill="${colors.primary}" fill-opacity="0.16" stroke="${colors.primary}" stroke-width="2.2"/><circle cx="80" cy="80" r="52" fill="none" stroke="${colors.secondary}" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="80" cy="80" r="34" fill="none" stroke="${colors.primary}" stroke-width="1.6"/><path d="M80 12 L90 42 L80 56 L70 42 Z M80 148 L90 118 L80 104 L70 118 Z M12 80 L42 70 L56 80 L42 90 Z M148 80 L118 70 L104 80 L118 90 Z M32 32 L56 46 L56 56 L46 56 Z M128 32 L104 46 L104 56 L114 56 Z M32 128 L56 114 L56 104 L46 104 Z M128 128 L104 114 L104 104 L114 104 Z" fill="${colors.secondary}" fill-opacity="0.65" stroke="${colors.primary}" stroke-width="1.2"/><circle cx="80" cy="80" r="10" fill="${colors.primary}"/></svg>`;
    return {
      name: 'Generated Mandala',
      svg,
      width: 240,
      height: 240,
      mode: 'offline-procedural',
      explanation: `Created a symmetrical mandala in ${colors.primary} & ${colors.secondary}.`,
    };
  }

  // 2. Floral / Rose / Lotus / Bouquet
  if (lower.includes('floral') || lower.includes('flower') || lower.includes('rose') || lower.includes('lotus') || lower.includes('bouquet')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140"><ellipse cx="48" cy="78" rx="30" ry="13" transform="rotate(-24 48 78)" fill="#66bb6a" fill-opacity="0.85"/><ellipse cx="152" cy="78" rx="30" ry="13" transform="rotate(24 152 78)" fill="#81c784" fill-opacity="0.85"/><circle cx="68" cy="64" r="22" fill="${colors.secondary}"/><circle cx="132" cy="64" r="22" fill="${colors.secondary}"/><circle cx="100" cy="48" r="26" fill="${colors.primary}"/><circle cx="100" cy="48" r="12" fill="${colors.secondary}"/><circle cx="100" cy="88" r="16" fill="${colors.primary}" fill-opacity="0.75"/></svg>`;
    return {
      name: 'Generated Floral Cluster',
      svg,
      width: 250,
      height: 175,
      mode: 'offline-procedural',
      explanation: `Created a layered floral cluster using ${colors.primary} & ${colors.secondary}.`,
    };
  }

  // 3. Frame / Border / Arch
  if (lower.includes('frame') || lower.includes('border') || lower.includes('arch')) {
    const isArch = lower.includes('arch');
    const svg = isArch
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 220"><path d="M16 208 L16 94 Q16 44 90 14 Q164 44 164 94 L164 208 Z" fill="none" stroke="${colors.primary}" stroke-width="4"/><path d="M26 198 L26 98 Q26 54 90 26 Q154 54 154 98 L154 198 Z" fill="none" stroke="${colors.secondary}" stroke-width="1.6"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260"><rect x="8" y="8" width="344" height="244" rx="10" fill="none" stroke="${colors.primary}" stroke-width="4"/><rect x="18" y="18" width="324" height="224" rx="6" fill="none" stroke="${colors.secondary}" stroke-width="1.5"/><circle cx="18" cy="18" r="6" fill="${colors.primary}"/><circle cx="342" cy="18" r="6" fill="${colors.primary}"/><circle cx="18" cy="242" r="6" fill="${colors.primary}"/><circle cx="342" cy="242" r="6" fill="${colors.primary}"/></svg>`;
    return {
      name: isArch ? 'Generated Arch Frame' : 'Generated Ornate Frame',
      svg,
      width: isArch ? 220 : 360,
      height: isArch ? 270 : 260,
      mode: 'offline-procedural',
      explanation: `Created a decorative ${isArch ? 'arch' : 'double-bordered'} frame in ${colors.primary}.`,
    };
  }

  // 4. Birthday / Balloon / Confetti / Party
  if (lower.includes('balloon') || lower.includes('birthday') || lower.includes('party') || lower.includes('confetti')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><ellipse cx="52" cy="58" rx="22" ry="28" fill="${colors.primary}"/><ellipse cx="188" cy="58" rx="22" ry="28" fill="${colors.secondary}"/><rect x="34" y="96" width="172" height="44" rx="22" fill="${colors.primary}" stroke="${colors.secondary}" stroke-width="2.5"/><text x="120" y="124" fill="${colors.text}" font-family="Georgia, serif" font-weight="bold" font-size="18" text-anchor="middle">${label}</text><circle cx="98" cy="28" r="5" fill="#ffd740"/><circle cx="142" cy="28" r="5" fill="#40c4ff"/><circle cx="120" cy="18" r="6" fill="#ff5252"/></svg>`;
    return {
      name: `Celebration: ${label}`,
      svg,
      width: 260,
      height: 175,
      mode: 'offline-procedural',
      explanation: `Created a celebration graphic with balloons & "${label}" badge.`,
    };
  }

  // 5. Brush Stroke / Splash / Gradient Background
  if (lower.includes('brush') || lower.includes('splash') || lower.includes('watercolor') || lower.includes('gradient')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 110"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colors.primary}"/><stop offset="100%" stop-color="${colors.secondary}"/></linearGradient></defs><path d="M18 36 Q96 12 184 28 Q260 40 302 20 Q310 62 280 82 Q195 98 102 82 Q34 72 12 78 Z" fill="url(#g1)" fill-opacity="0.78"/></svg>`;
    return {
      name: 'Generated Watercolor Brush',
      svg,
      width: 320,
      height: 110,
      mode: 'offline-procedural',
      explanation: `Created a colorful gradient brush splash (${colors.primary} → ${colors.secondary}).`,
    };
  }

  // 6. Divider / Line
  if (lower.includes('divider') || lower.includes('line')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 46"><line x1="12" y1="23" x2="128" y2="23" stroke="${colors.primary}" stroke-width="2.5"/><line x1="192" y1="23" x2="308" y2="23" stroke="${colors.primary}" stroke-width="2.5"/><polygon points="160,8 176,23 160,38 144,23" fill="${colors.secondary}" stroke="${colors.primary}" stroke-width="2"/></svg>`;
    return {
      name: 'Generated Ornate Divider',
      svg,
      width: 340,
      height: 48,
      mode: 'offline-procedural',
      explanation: `Created a decorative diamond divider in ${colors.primary}.`,
    };
  }

  // 7. Heart / Love / Ring
  if (lower.includes('heart') || lower.includes('love')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 125"><path d="M70 110 C28 84 12 58 12 38 C12 20 26 8 42 8 C54 8 64 15 70 25 C76 15 86 8 98 8 C114 8 128 20 128 38 C128 58 112 84 70 110 Z" fill="${colors.primary}" stroke="${colors.secondary}" stroke-width="3"/></svg>`;
    return {
      name: 'Generated Love Heart',
      svg,
      width: 140,
      height: 125,
      mode: 'offline-procedural',
      explanation: `Created a heart graphic in ${colors.primary} with ${colors.secondary} outline.`,
    };
  }

  // Default: Stylized Ribbon / Badge with user's extracted label & palette
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 94"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${colors.primary}"/><stop offset="100%" stop-color="${colors.secondary}"/></linearGradient></defs><rect x="5" y="5" width="250" height="84" rx="42" fill="url(#bg)" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2"/><rect x="11" y="11" width="238" height="72" rx="36" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1"/><text x="130" y="55" fill="${colors.text}" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">${label}</text></svg>`;
  return {
    name: `Badge: ${label}`,
    svg,
    width: 260,
    height: 94,
    mode: 'offline-procedural',
    explanation: `Created a custom styled badge ("${label}") in ${colors.primary} & ${colors.secondary}.`,
  };
}

export async function generateAssetFromPrompt(
  prompt: string,
  config: AssistantConfig
): Promise<GeneratedAssetResult> {
  const systemInstruction =
    'You are a graphic design SVG generator. Reply ONLY with a single clean <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">...</svg> graphic matching the user prompt. No markdown fences, no scripts.';

  if (config.provider === 'ollama') {
    try {
      const res = await fetch(`${config.ollamaUrl.replace(/\/$/, '')}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: config.ollamaModel || 'llama3.2',
          prompt: `${systemInstruction}\nUser request: ${prompt}`,
          stream: false,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { response?: string };
        const cleanSvg = sanitizeSvg(data.response || '');
        if (cleanSvg) {
          return {
            name: `Ollama: ${prompt.slice(0, 24)}`,
            svg: cleanSvg,
            width: 220,
            height: 220,
            mode: 'ollama',
            explanation: `Generated via local Ollama model (${config.ollamaModel}).`,
          };
        }
      }
    } catch {
      // Fall through to offline procedural generator
    }
  }

  if (config.provider === 'openai-compatible' && config.apiKey.trim()) {
    try {
      const res = await fetch(config.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: config.apiModel || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content || '';
        const cleanSvg = sanitizeSvg(content);
        if (cleanSvg) {
          return {
            name: `AI: ${prompt.slice(0, 24)}`,
            svg: cleanSvg,
            width: 220,
            height: 220,
            mode: 'custom-api',
            explanation: `Generated via connected model (${config.apiModel}).`,
          };
        }
      }
    } catch {
      // Fall through to offline procedural generator
    }
  }

  return generateProceduralAsset(prompt);
}
