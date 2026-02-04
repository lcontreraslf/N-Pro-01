
/**
 * Chilean RUT validation logic
 */
export const validateRUT = (rut: string): boolean => {
  if (!rut || rut.length < 3) return false;
  
  // Clean RUT: remove dots and dashes
  const cleanRUT = rut.replace(/[.-]/g, '').toUpperCase();
  if (!/^\d+[0-9K]$/.test(cleanRUT)) return false;

  const dv = cleanRUT.slice(-1);
  const cuerpo = cleanRUT.slice(0, -1);

  let suma = 0;
  let multiplo = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += multiplo * parseInt(cuerpo.charAt(i), 10);
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }

  const dvEsperado = 11 - (suma % 11);
  let dvCalculado = '';

  if (dvEsperado === 11) dvCalculado = '0';
  else if (dvEsperado === 10) dvCalculado = 'K';
  else dvCalculado = dvEsperado.toString();

  return dv === dvCalculado;
};

export const formatRUT = (rut: string): string => {
  const clean = rut.replace(/[.-]/g, '').toUpperCase();
  if (clean.length < 2) return clean;
  
  const dv = clean.slice(-1);
  const cuerpo = clean.slice(0, -1);
  
  return cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '-' + dv;
};
