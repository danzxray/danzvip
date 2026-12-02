
const major = Number(process.versions.node.split('.')[0])

const supportedVersions = [20, 23, 24]

if (!supportedVersions.includes(major)) {
  console.error(
    '\n❌ DANZVIP hanya mendukung Node.js versi 20, 23, dan 24.\n' +
    `Versi Node.js kamu saat ini: ${process.versions.node}\n` +
    'Silakan gunakan Node.js 20, 23, atau 24.\n'
  )

  process.exit(1)
}

console.log(
  `✅ DANZVIP berjalan dengan Node.js ${process.versions.node}`
)

