/**
* @class Lip-sync en español (rioplatense) para TalkingHead
*
* Convierte texto en "visemas" (posiciones de la boca) estilo Oculus.
* El español se escribe casi como se pronuncia, así que alcanza con
* una tabla de letras y algunas reglas de contexto:
* - dígrafos ch, ll, rr, qu, gu
* - c y g suaves o fuertes según la vocal que sigue
* - h muda, u muda en que/qui/gue/gui
* - ll / y rioplatense ("sh")
* - números a palabras
*/

class LipsyncEs {

  constructor() {

    this.visemes = {
      'a': 'aa', 'á': 'aa',
      'e': 'E', 'é': 'E',
      'i': 'I', 'í': 'I',
      'o': 'O', 'ó': 'O',
      'u': 'U', 'ú': 'U', 'ü': 'U', 'w': 'U',
      'b': 'PP', 'p': 'PP', 'm': 'PP', 'v': 'PP',
      'f': 'FF',
      'd': 'DD', 't': 'DD',
      'c': 'kk', 'k': 'kk', 'g': 'kk', 'q': 'kk', 'j': 'kk',
      'x': 'kk',
      's': 'SS', 'z': 'SS',
      'n': 'nn', 'ñ': 'nn', 'l': 'nn',
      'r': 'RR',
      'y': 'CH'
    };

    this.vowels = 'aáeéiíoóuúü';
    this.frontVowels = 'eéií';

    this.visemeDurations = {
      'aa': 0.95, 'E': 0.90, 'I': 0.92, 'O': 0.96, 'U': 0.95, 'PP': 1.08,
      'SS': 1.23, 'DD': 1.05, 'FF': 1.00, 'kk': 1.21, 'nn': 0.88,
      'RR': 0.88, 'CH': 1.15, 'sil': 1
    };

    this.specialDurations = { ' ': 1, ',': 3, '-': 0.5 };

    this.units = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez',
      'once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve',
      'veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis',
      'veintisiete','veintiocho','veintinueve'];
    this.tens = ['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
    this.hundreds = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos',
      'seiscientos','setecientos','ochocientos','novecientos'];

    this.symbols = { '%': 'por ciento', '&': 'y', '+': 'más', '$': 'pesos', '€': 'euros' };
    this.symbolsReg = /[%&\+\$€]/g;
  }

  numberToWords(x) {
    const n = parseInt(x, 10);
    if ( isNaN(n) ) return x;
    // Teléfonos o códigos: dígito por dígito (911 -> nueve uno uno)
    if ( x.length <= 4 && x.length >= 3 && n < 1000 && (x === '911' || x === '102' || x === '137' || x === '145') ) {
      return [...x].map( d => this.units[d] ).join(' ');
    }
    if ( x.length > 9 || ( x.length > 1 && x[0] === '0' ) ) {
      return [...x].map( d => this.units[d] ).join(' ');
    }
    const below100 = (n) => {
      if ( n < 30 ) return this.units[n];
      const t = Math.floor(n/10), u = n % 10;
      return u ? this.tens[t] + ' y ' + this.units[u] : this.tens[t];
    };
    const below1000 = (n) => {
      if ( n === 100 ) return 'cien';
      const h = Math.floor(n/100), r = n % 100;
      return [ h ? this.hundreds[h] : '', r ? below100(r) : '' ].filter(Boolean).join(' ');
    };
    if ( n < 1000 ) return below1000(n);
    if ( n < 1e6 ) {
      const th = Math.floor(n/1000), r = n % 1000;
      return ( th === 1 ? 'mil' : below1000(th) + ' mil' ) + ( r ? ' ' + below1000(r) : '' );
    }
    const mi = Math.floor(n/1e6), r = n % 1e6;
    return ( mi === 1 ? 'un millón' : below1000(mi) + ' millones' ) + ( r ? ' ' + this.numberToWords(String(r)) : '' );
  }

  preProcessText(s) {
    return s.replace(/[#_*\'\":;¿¡()\[\]]/g,'')
      .replace( this.symbolsReg, (sym) => ' ' + this.symbols[sym] + ' ' )
      .replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1')
      .replace(/(\d)\,(\d)/g, '$1 coma $2')
      .replace(/\d+/g, this.numberToWords.bind(this))
      .replace(/\s+/g, ' ')
      .normalize('NFC')
      .trim();
  }

  wordsToVisemes(w) {
    let o = { words: w, visemes: [], times: [], durations: [] };
    let t = 0;
    const push = (viseme) => {
      if ( o.visemes.length && o.visemes[ o.visemes.length-1 ] === viseme ) {
        const d = 0.7 * (this.visemeDurations[viseme] || 1);
        o.durations[ o.durations.length-1 ] += d;
        t += d;
      } else {
        const d = this.visemeDurations[viseme] || 1;
        o.visemes.push(viseme); o.times.push(t); o.durations.push(d);
        t += d;
      }
    };

    const chars = [...w.toLowerCase()];
    const isLetter = (c) => c !== undefined && /\p{L}/u.test(c);
    const isVowel = (c) => c !== undefined && this.vowels.includes(c);
    const isFront = (c) => c !== undefined && this.frontVowels.includes(c);

    let i = 0;
    while ( i < chars.length ) {
      const c = chars[i], c1 = chars[i+1], c2 = chars[i+2];

      if ( c === 'c' && c1 === 'h' ) { push('CH'); i += 2; continue; }   // chico
      if ( c === 'l' && c1 === 'l' ) { push('CH'); i += 2; continue; }   // llamá (rioplatense)
      if ( c === 'r' && c1 === 'r' ) { push('RR'); i += 2; continue; }   // perro
      if ( c === 'q' ) { push('kk'); i += ( c1 === 'u' ) ? 2 : 1; continue; } // que, qui
      if ( c === 'g' ) {
        if ( c1 === 'u' && isFront(c2) ) { push('kk'); i += 2; }         // guerra
        else { push('kk'); i++; }                                         // gato, gente (j)
        continue;
      }
      if ( c === 'c' ) { push( isFront(c1) ? 'SS' : 'kk' ); i++; continue; } // cero / casa
      if ( c === 'h' ) { i++; continue; }                                 // hola
      if ( c === 'y' ) { push( isVowel(c1) ? 'CH' : 'I' ); i++; continue; }  // yo / hoy, y
      if ( c === 'x' ) { push('kk'); push('SS'); i++; continue; }          // éxito

      let viseme = this.visemes[c];
      if ( viseme === undefined && isLetter(c) ) viseme = this.visemes[ c.normalize('NFD')[0] ];
      if ( viseme ) push(viseme);
      else t += this.specialDurations[c] || 0;
      i++;
    }
    return o;
  }
}

export { LipsyncEs };
