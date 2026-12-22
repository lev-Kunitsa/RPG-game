module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/js/**/*.js', '!src/js/**/*.test.js'],
  coverageThreshold: {
    global: {
      statements: 70,
      branches: 70,
      functions: 70,
      lines: 70,
    },
  },
};
