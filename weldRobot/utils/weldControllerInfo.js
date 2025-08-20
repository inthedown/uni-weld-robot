import { uuid } from '@/utils/uuid.js'
import dbBase from '@/utils/dbBase.js'

const dbName = 'weld_controller_info.db'

export default {
  async initControllerTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS weld_controller_info (
        uuid VARCHAR(255) PRIMARY KEY NOT NULL,
        controller_id VARCHAR(36) NOT NULL,
        controller_ip VARCHAR(16),
        init_position VARCHAR(1024),
        created_time VARCHAR(20),
        last_con_time VARCHAR(20)
      );
    `
    return dbBase.executeSql(dbName, sql)
  },

  insertOrUpdateDevice(deviceIp) {
    const now = new Date().toISOString()
    return dbBase.selectSql(dbName, `SELECT uuid FROM weld_controller_info WHERE controller_ip='${deviceIp}'`)
      .then(rows => {
        if (rows.length === 0) {
          const id = uuid()
          const cid = uuid()
          return dbBase.executeSql(dbName, `
            INSERT INTO weld_controller_info
            (uuid, controller_id, controller_ip, init_position, created_time, last_con_time)
            VALUES ('${id}', '${cid}', '${deviceIp}', '{"x":0,"y":0,"z":0,"rx":0,"ry":0,"rz":0}', '${now}', '${now}')
          `)
        } else {
          return dbBase.executeSql(dbName, `
            UPDATE weld_controller_info SET last_con_time='${now}' WHERE controller_ip='${deviceIp}'
          `)
        }
      })
  }
}
