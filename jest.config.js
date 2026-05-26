// eslint-disable-next-line no-undef
module.exports = {
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    // eslint-disable-next-line no-dupe-keys
    '^.+\\.tsx?$': '<rootDir>/node_modules/ts-jest/preprocessor.js',
    '^.+\\.svg$': '<rootDir>/svgTransform.js',
    '\\.js$': '<rootDir>/node_modules/babel-jest',
  },
  testEnvironment: 'jsdom',
  testRegex: '(/__tests__/.*|(\\.|/)(test|spec))\\.(jsx?|tsx?)$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  collectCoverage: true,
  mapCoverage: true,
  transformIgnorePatterns: ['/node_modules/(?!@amcharts|d3-)'],
}
