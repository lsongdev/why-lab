export function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name,value] of Object.entries(attributes)) {
    if (value == null || value === false) continue;
    if (name === "class") node.className = String(value);
    else if (name === "html") node.innerHTML = String(value);
    else if (name === "style" && typeof value === "object") Object.assign(node.style,value);
    else if (name.startsWith("on") && typeof value === "function") node.addEventListener(name.slice(2).toLowerCase(),value);
    else node.setAttribute(name,String(value));
  }
  for (const child of children) if (child != null && child !== false) node.append(child);
  return node;
}

export const clamp = (value,min,max) => Math.max(min,Math.min(max,value));

export function easeInOut(value) {
  return value < 0.5 ? 2*value*value : 1-(-2*value+2)**2/2;
}
