'use strict';

module.exports = {
  up: (queryInterface, Sequelize) =>
    queryInterface
      .createTable(
        { schema: 'elg_search', tableName: 'CwaMethod' },
        {
          pollutantCode: {
            type: Sequelize.INTEGER,
            allowNull: false,
            field: 'pollutant_code',
          },
          samplePreparation: {
            type: Sequelize.STRING,
            allowNull: true,
            field: 'sample_preparation',
          },
          methodology: {
            type: Sequelize.STRING,
            allowNull: true,
            field: 'methodology',
          },
          method: {
            type: Sequelize.STRING,
            allowNull: false,
            field: 'method',
          },
        }
      )
      .then(() => queryInterface.addIndex({ schema: 'elg_search', tableName: 'CwaMethod' }, ['pollutant_code'])),
  down: (queryInterface) => queryInterface.dropTable({ schema: 'elg_search', tableName: 'CwaMethod' }),
};
