import QR from 'qrcode';

/**
 * QR code em SVG, calculado de forma síncrona: funciona tanto no build (plano do professor)
 * quanto no navegador (página da turma, que é um componente cliente).
 */
function svgDoQR(url: string) {
  const { modules } = QR.create(url, { errorCorrectionLevel: 'M' });
  const n = modules.size, m = 1; // m = margem em módulos
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (modules.get(y, x)) d += `M${x + m} ${y + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><path fill="#0f172a" d="${d}"/></svg>`;
}

export default function QRCode({ url, rotulo, tamanho = 132 }: { url: string; rotulo: string; tamanho?: number }) {
  const svg = svgDoQR(url);
  return (
    <figure className="inline-flex flex-col items-center gap-2">
      <span
        role="img"
        aria-label={`QR code: ${rotulo}`}
        className="block rounded-xl bg-white p-2"
        style={{ width: tamanho, height: tamanho }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <figcaption className="max-w-[11rem] text-center text-xs leading-snug text-tinta-2">{rotulo}</figcaption>
    </figure>
  );
}
