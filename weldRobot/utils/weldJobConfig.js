import { uuid } from '@/utils/uuid.js'
import dbBase from '@/utils/dbBase.js'

const dbName = 'weld_job_config.db'

export default {
  async initJobTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS weld_job_config (
        uuid VARCHAR(255) PRIMARY KEY NOT NULL,
        name VARCHAR(256) NOT NULL,
        amplitude VARCHAR(36),
        electric VARCHAR(36),
        voltage VARCHAR(20),
        speed VARCHAR(36),
        create_time VARCHAR(20),
        update_time VARCHAR(20)
      );
    `
    return dbBase.executeSql(dbName, sql)
  },

  getAllWeldParams() {
    return dbBase.selectSql(dbName, `SELECT * FROM weld_job_config ORDER BY create_time DESC`)
  },

  addWeldParam(formData) {
    const ts = new Date().toISOString()
    const id = uuid()
    return dbBase.executeSql(dbName, `
      INSERT INTO weld_job_config (
        uuid, name, amplitude, electric, voltage, speed, create_time, update_time
      ) VALUES (
        '${id}', '${formData.name}', '${formData.amplitude}',
        '${formData.electric}', '${formData.voltage}',
        '${formData.speed}', '${ts}', '${ts}'
      )
    `)
  }
}
