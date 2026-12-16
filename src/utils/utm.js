const CHAVE_UTM = "orca_utm_params";
const CAMPOS_UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "plano"];

/**
 * Lê os parâmetros UTM (e o "plano" escolhido na landing, se houver) da
 * URL atual e persiste em localStorage — first-touch: não sobrescreve se
 * já existir algo capturado nesta sessão do navegador.
 *
 * Chame isto uma vez, o quanto antes, ao carregar o app (ver main.jsx).
 */
export function capturarUtmDaUrl() {
  const params = new URLSearchParams(window.location.search);
  const capturados = {};
  let temAlgum = false;

  CAMPOS_UTM.forEach((campo) => {
    const valor = params.get(campo);
    if (valor) {
      capturados[campo] = valor;
      temAlgum = true;
    }
  });

  if (temAlgum && !localStorage.getItem(CHAVE_UTM)) {
    capturados.capturado_em = new Date().toISOString();
    localStorage.setItem(CHAVE_UTM, JSON.stringify(capturados));
  }
}

/**
 * Retorna o UTM capturado nesta sessão (ou {} se nenhum foi registrado).
 * Usado para anexar como parâmetros extras em eventos de conversão.
 */
export function obterUtmCapturado() {
  try {
    const bruto = localStorage.getItem(CHAVE_UTM);
    return bruto ? JSON.parse(bruto) : {};
  } catch {
    return {};
  }
}
