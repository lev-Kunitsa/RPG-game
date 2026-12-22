module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/js/weapons/*.js'],
  coverageThreshold: {
    global: {
      statements: 70,
      branches: 70,
      functions: 70,
      lines: 70,
    },
  },
};
