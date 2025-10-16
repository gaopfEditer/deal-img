const fs = require('fs');
const path = require('path');

console.log('🎨 DealImg 图片编辑器设置脚本');
console.log('================================');

// 检查是否存在 node_modules
if (!fs.existsSync('node_modules')) {
  console.log('📦 正在安装依赖...');
  console.log('请运行: npm install');
} else {
  console.log('✅ 依赖已安装');
}

console.log('\n🚀 启动开发服务器:');
console.log('npm run dev');
console.log('\n📖 打开浏览器访问: http://localhost:3000');
console.log('\n🎯 功能特性:');
console.log('- 文本编辑');
console.log('- 图形绘制 (矩形、圆形、线条)');
console.log('- 图片上传和编辑');
console.log('- 图层管理');
console.log('- 属性编辑');
console.log('- 导出为PNG');
console.log('\n✨ 开始创作吧！');
