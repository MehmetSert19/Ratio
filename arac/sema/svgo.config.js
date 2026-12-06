// floatPrecision 1: koordinatlar pt cinsinden; 0,1 pt hata 6x büyütmede bile < 0,5 px
module.exports = {
  multipass: true, floatPrecision: +(process.env.SVG_HASSAS || 1),
  plugins: [{ name: 'preset-default', params: { overrides: { removeViewBox: false, convertPathData: { curveSmoothShorthands: false } } } }],
};
