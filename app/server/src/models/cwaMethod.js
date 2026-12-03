module.exports = (sequelize, DataTypes) => {
  const CwaMethod = sequelize.define(
    'CwaMethod',
    {
      pollutantCode: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'pollutant_code',
      },
      samplePreparation: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'sample_preparation',
      },
      methodology: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'methodology',
      },
      method: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'method',
      },
    },
    { timestamps: false, schema: 'elg_search', tableName: 'CwaMethod' }
  );

  // Table has no id primary key; prevent Sequelize from selecting a non-existent id column.
  CwaMethod.removeAttribute('id');

  return CwaMethod;
};
