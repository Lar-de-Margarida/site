// importa os plugins do Eleventy usados no projeto (navegação & imagem)
const eleventyNavigationPlugin = require('@11ty/eleventy-navigation');
const { DateTime } = require('luxon');
const Image = require('@11ty/eleventy-img');
const path = require('path');

// permite usar {% image... %} para criar imagens responsivas e otimizadas
// ALTERE AQUI AS MEDIA QUERIES E LARGURAS PADRÃO, SE NECESSÁRIO
async function imageShortcode(src, alt, className, loading, sizes = '(max-width: 600px) 400px, 850px') {
  // não passou "alt"? erro proposital. string vazia ("") é aceita normalmente
  if (alt === undefined) {
    throw new Error(`Faltou o atributo \`alt\` na imagem responsiva de: ${src}`);
  }

  // gera os metadados da imagem otimizada (múltiplos tamanhos e formatos)
  let metadata = await Image(`${src}`, {
    widths: [200, 400, 850, 1920, 2500],
    formats: ['webp', 'jpeg'],
    urlPath: '/images/',
    outputDir: './public/images',
    filenameFormat: function (id, src, width, format, options) {
      const extension = path.extname(src);
      const name = path.basename(src, extension);
      return `${name}-${width}w.${format}`;
    },
  });

  // pega a menor e a maior versão da imagem para os atributos do <picture>/<img>
  let lowsrc = metadata.jpeg[0];
  let highsrc = metadata.jpeg[metadata.jpeg.length - 1];

  // é isso que é retornado quando {% image ... %} é usado numa página
  return `<picture class="${className}">
    ${Object.values(metadata)
      .map((imageFormat) => {
        return `  <source type="${imageFormat[0].sourceType}" srcset="${imageFormat
          .map((entry) => entry.srcset)
          .join(', ')}" sizes="${sizes}">`;
      })
      .join('\n')}
      <img
        src="${lowsrc.url}"
        width="${highsrc.width}"
        height="${highsrc.height}"
        alt="${alt}"
        loading="${loading}"
        decoding="async">
    </picture>`;
}

module.exports = function (eleventyConfig) {
  // adiciona o plugin de navegação (facilita montar menus)
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  // copia CSS, assets, robots.txt e os arquivos de configuração do CMS direto para /public
  eleventyConfig.addPassthroughCopy('./src/css/**/*.css');
  eleventyConfig.addPassthroughCopy('./src/assets');
  eleventyConfig.addPassthroughCopy('./src/admin');
  eleventyConfig.addPassthroughCopy('./src/_redirects');
  eleventyConfig.addPassthroughCopy({ './src/robots.txt': '/robots.txt' });

  // abre o navegador automaticamente no "npm start" e observa mudanças no CSS
  // (não dispara rebuild completo do Eleventy, só recarrega o CSS)
  eleventyConfig.setBrowserSyncConfig({
    open: true,
    files: './public/css/**/*.css',
  });

  // habilita o shortcode {% image %} para gerar imagens otimizadas (em webp quando possível)
  eleventyConfig.addNunjucksAsyncShortcode('image', imageShortcode);

  // por padrão, o Eleventy exibe datas no formato bruto do JS (Fri Dec 02 18:00:00 GMT-0600)
  // este filtro converte pra um formato de data legível e localizado
  // (mais detalhes: https://moment.github.io/luxon/api-docs/index.html#datetime)
  eleventyConfig.addFilter('postDate', (dateObj) => {
    return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_MED);
  });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      layouts: "_layouts",
      output: 'public',
    },
    // permite que arquivos .html usem a linguagem de template Nunjucks
    htmlTemplateEngine: 'njk',
  };
};
