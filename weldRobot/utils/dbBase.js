const dbBase = {
  openDatabase(dbName) {
    return new Promise((resolve, reject) => {
      if (plus.sqlite.isOpenDatabase({
        name: dbName,
        path: `_doc/${dbName}`
      })) return resolve()

      plus.sqlite.openDatabase({
        name: dbName,
        path: `_doc/${dbName}`,
        success: resolve,
        fail: reject
      })
    })
  },

  executeSql(dbName, sql) {
    return this.openDatabase(dbName).then(() =>
      new Promise((resolve, reject) => {
        plus.sqlite.executeSql({
          name: dbName,
          sql,
          success: resolve,
          fail: reject
        })
      })
    )
  },

  selectSql(dbName, sql) {
    return this.openDatabase(dbName).then(() =>
      new Promise((resolve, reject) => {
        plus.sqlite.selectSql({
          name: dbName,
          sql,
          success: resolve,
          fail: reject
        })
      })
    )
  }
}

export default dbBase
