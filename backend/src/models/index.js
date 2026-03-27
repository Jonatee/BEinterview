const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "database.sqlite",
  logging: false,
});

const News = sequelize.define(
  "News",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "news",
  }
);

const Tag = sequelize.define(
  "Tag",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "tags",
  }
);

const Picture = sequelize.define(
  "Picture",
  {
    url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "pictures",
  }
);

const View = sequelize.define(
  "View",
  {
    sourceType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sourceId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "views",
  }
);

const Reaction = sequelize.define(
  "Reaction",
  {
    sourceType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sourceId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("like", "dislike"),
      allowNull: false,
    },
  },
  {
    tableName: "reactions",
  }
);

News.belongsToMany(Tag, { through: "news_tags", as: "tags" });
Tag.belongsToMany(News, { through: "news_tags", as: "newsItems" });

News.hasMany(Picture, {
  as: "pictures",
  foreignKey: "newsId",
  onDelete: "CASCADE",
});
Picture.belongsTo(News, { foreignKey: "newsId" });

async function initializeDatabase() {
  await sequelize.sync();
}

module.exports = {
  sequelize,
  News,
  Tag,
  Picture,
  View,
  Reaction,
  initializeDatabase,
};
