const fs = require('fs');
const path = require('path');

// 配置文件路径
const sourceFile = path.join(__dirname, 'gua_data.json');
const outputDir = path.join(__dirname, '..', 'data');
const hexagramsDir = path.join(outputDir, 'hexagrams');

// 确保目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
if (!fs.existsSync(hexagramsDir)) {
  fs.mkdirSync(hexagramsDir, { recursive: true });
}

try {
  // 读取源数据
  console.log('读取 gua_data.json 中...');
  const rawData = fs.readFileSync(sourceFile, 'utf8');
  const allGua = JSON.parse(rawData);

  const indexData = [];
  const relationsData = [];

  allGua.forEach((gua) => {
    const paddedId = String(gua.id).padStart(2, '0');

    // 1. 提取骨架索引字段
    indexData.push({
      id: gua.id,
      name: gua.name,
      fullName: gua.fullName,
      gongName: gua.gongName,
      guaXiang: gua.guaXiang,
      upperGua: gua.upperGua,
      lowerGua: gua.lowerGua
    });

    // 2. 提取关系映射字段
    relationsData.push({
      id: gua.id,
      huGua: gua.huGua,
      cuoGua: gua.cuoGua,
      zongGua: gua.zongGua
    });

    // 3. 写入单卦详细数据 (01.json - 64.json)
    const filePath = path.join(hexagramsDir, `${paddedId}.json`);
    fs.writeFileSync(filePath, JSON.stringify(gua, null, 2), 'utf8');
  });

  // 写入骨架索引表
  fs.writeFileSync(
    path.join(outputDir, 'index.json'),
    JSON.stringify(indexData, null, 2),
    'utf8'
  );

  // 写入关系映射表
  fs.writeFileSync(
    path.join(outputDir, 'relations.json'),
    JSON.stringify(relationsData, null, 2),
    'utf8'
  );

  console.log('拆分完成。');
  console.log(`- 骨架索引已生成: data/index.json`);
  console.log(`- 关系映射已生成: data/relations.json`);
  console.log(`- 单卦详单已生成: data/hexagrams/01.json 至 data/hexagrams/64.json`);

} catch (error) {
  console.error('发生错误:', error.message);
}
