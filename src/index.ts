
const DANZZ_BLUE = '\x1b[38;5;39m'
const DANZZ_RESET = '\x1b[0m'

console.log(
  DANZZ_BLUE +
  `
██████╗  █████╗ ███╗   ██╗███████╗███████╗
██╔══██╗██╔══██╗████╗  ██║╚══███╔╝╚══███╔╝
██║  ██║███████║██╔██╗ ██║  ███╔╝   ███╔╝
██║  ██║██╔══██║██║╚██╗██║ ███╔╝   ███╔╝
██████╔╝██║  ██║██║ ╚████║███████╗███████╗

       DANZZ VIP SUCCESS

       UPDATE 3 DESEMBER 2026
       TELE : @UknowDanz

  TERIMAKASIH SUDAH MENGGUNAKAN
          BAILES DANZ VIP
` +
  DANZZ_RESET
)

import makeWASocket from './Socket/index'

export * from '../WAProto/index.js'
export * from './Utils/index'
export * from './Types/index'
export * from './Defaults/index'
export * from './WABinary/index'
export * from './WAM/index'
export * from './WAUSync/index'

export type WASocket = ReturnType<typeof makeWASocket>

export { makeWASocket }

export default makeWASocket
