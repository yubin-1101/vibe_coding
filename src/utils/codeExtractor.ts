interface ExtractedResult {
  description: string;
  code: string | null;
}

export function extractCode(text: string): ExtractedResult {
  // Try to find ```html ... ``` fenced block
  const fenceRegex = /```html\s*\n([\s\S]*?)```/i;
  const match = text.match(fenceRegex);

  if (match) {
    const code = match[1].trim();
    const description = text
      .replace(fenceRegex, '')
      .trim()
      .replace(/^\n+|\n+$/g, '');
    return { description: description || '코드가 생성되었습니다.', code };
  }

  // Fallback: try generic code fence
  const genericFence = /```\s*\n([\s\S]*?)```/;
  const genericMatch = text.match(genericFence);
  if (genericMatch && genericMatch[1].includes('<')) {
    const code = genericMatch[1].trim();
    const description = text
      .replace(genericFence, '')
      .trim()
      .replace(/^\n+|\n+$/g, '');
    return { description: description || '코드가 생성되었습니다.', code };
  }

  // Fallback: detect raw HTML
  if (text.includes('<!DOCTYPE') || text.includes('<html')) {
    const htmlStart = text.indexOf('<!DOCTYPE') !== -1
      ? text.indexOf('<!DOCTYPE')
      : text.indexOf('<html');
    return {
      description: text.substring(0, htmlStart).trim() || '코드가 생성되었습니다.',
      code: text.substring(htmlStart).trim(),
    };
  }

  // No code found
  return { description: text, code: null };
}
