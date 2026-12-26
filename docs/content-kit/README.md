# 开局一座基地 · 运营上传文件与参数

## 先分清三种文件

| 目录 | 用途 | 当前能否直接读取 |
|---|---|---|
| [current/buildings.json](current/buildings.json) | 新增一座五级火控终端，复用雷达站模型 | 能，现有建筑包入口 |
| [current/campaign.json](current/campaign.json) | v2.8 战役，覆盖第 1 战区的敌军与参数 | 能，现有战役包入口 |
| [source](source) | 从项目复制的雷达站、激光防空塔、机械犬源码与配置 | 开发参考，需要按项目路径注册和构建 |
| [draft](draft) | 建议的统一运营接口，九类独立配置和一个模型 JS | 待实现，不可写入当前缓存 |
| [reference.json](reference.json) | 当前 31 个普通建筑模型、音效、地图、30 座防御塔、95 个友军条目和 57 个敌军图鉴条目的快照 | 只供选值和核对，不能作为发布包 |

运营人员按条目编辑。发布服务将通过校验的内容合成一份版本清单，玩家进入新战区时一次性启用。新模型由开发人员提供 JS，普通改数值、解锁、刷怪、地图组合只交 JSON。已有加载器读取本地缓存，项目尚无运营上传、联网拉取和通用模板注册服务。

## 1. 当前可以直接使用

### 1.1 基础建筑包

完整示例见 [buildings.json](current/buildings.json)。根对象为 version=1、可选正整数 revision 和 buildings 数组，最多 128 条。每次提交整份扩展列表，与内置建筑合并。不能覆盖内置 ID，当前也不会按 revision 自动拒绝旧建筑包。

| 字段 | 必填 | 类型与限制 |
|---|---|---|
| id | 是 | 字符串，正则 `^[a-z][a-zA-Z0-9_]{0,47}$`，保持唯一且永久不变 |
| name / info | 是 | 名称 1～8 字符，全图鉴唯一，说明 1～40 字符 |
| model | 是 | 已注册的模型 ID，见 reference.json 的 buildingModels。运营包不能写 slot |
| cost / hp / limit | 是 | 正整数，前两项上限 99999，同类建造上限 1～36 |
| unlock | 是 | 二选一。示例 `{"clearZone":0}` 表示初始开放，范围 0～150。或 `{"blueprint":"lab","level":3}`，等级 2～5 |
| effects | 是 | 至少一个允许效果。多个同类加成通常取最大值，不可自行发明键 |
| upgradeCosts / upgradeHp | 可选，成对 | 各含 4 个 1～99999 的整数，依次对应升到 2～5 级的费用和总耐久。耐久从初始 hp 起严格递增 |
| requires / neighbor | 可选 | 前置或相邻建筑 ID。不能引用自己或再有依赖的建筑 |
| zones | 可选 | 非空数组，战区编号 1～150。全战区适用时省略 |
| sounds | 可选 | select、build、move、repair、destroy、upgrade，值取 reference.json 的 sounds，缺项继承模型 |

蓝图可选 lab、training、barracks、radar、hive、airport、factory。常规模式中图纸等级与单局建筑等级分开，需科技来源的条目还要满足实验室运行条件。

| effects 键 | 含义 |
|---|---|
| repair / rescue / heal | 邻接维修、应急维修、主基地恢复，整数 1～1000 |
| coreRate / towerRate / towerRange / range | 主塔射速、防御塔射速、防御塔射程、全军射程 |
| infantry / vehicle / flight / antiArmor | 步兵、地面载具、空军、对地装甲增伤 |
| infantryDiscount / vehicleDiscount / airDiscount | 三种部署折扣 |
| flightRate / vehicleRate / rotor / swarm / supply | 空军、地面载具、旋翼、蜂群、邻接兵工厂或战车工厂的射速加成 |
| march / flightRange / groundRange / slowGround | 行军、空军射程、地面射程、敌军地面减速 |
| shield / nano / salvage | 减伤、纳米维修、击杀回收 |

除首行外均为 1～80 的整数，具体换算见 mini/facilities/effects.js、mini/facilities/grid.js 和 mini/campaign.js。扩展建筑禁止 income。新建筑复用工厂外观不会自动获得生产能力，升级耐久也不会自动升级 effects。主基地、矿场、兵工厂的特殊参数分别见 mini/buildings 下的 core、mine、barracks。

### 1.2 战役包

完整示例见 [campaign.json](current/campaign.json)。根对象只接受以下五项。

| 字段 | 取值 |
|---|---|
| version | 固定 2 |
| revision | 1～999999，必须高于随包修订号，当前随包为 7。建议发布端再限制严格递增 |
| seed | 1～2147483646 整数，决定波次生成 |
| waveCounts | 5 个整数，依次表示五个小关的波次数，各 10～40，不递减 |
| overrides | 战区编号字符串到覆盖参数的映射，编号从 1 开始，无覆盖时传空对象 |

每个覆盖对象可选 theme（0～7 的主题编号）、seed、cash（960～5000 整数）、health（敌军血量倍率 0.5～3）、waveCounts、boss（已启用的 BOSS 字符串 ID）、elite（已开放的精英 ID）、specialty（6、8、9、10、11、12、13、14、16 中的一个）。boss 只指定该战区最后一个小关的终局首领，其他首领仍按轮换表。specialty 从第二小关开始追加。下一战区首关波次不能比上一战区末关少。全局 waveCounts 原样用于第一战区，后续默认由末项和区域序号推算。

theme 控制主题及部分敌军组合，地形仍由 battle/region.js 根据战区编号选择。当前版本不能通过此包自定义道路坐标、精确的逐波名单或新增第 151 个战区。

### 1.3 校验与本地接入

从项目根目录执行：

```sh
node scripts/check-buildings.mjs docs/content-kit/current/buildings.json
node scripts/check-campaign.mjs docs/content-kit/current/campaign.json
```

由可信的平台适配器校验并写入以下缓存。两个值均可用 JSON 字符串。不要在正在进行的关卡中替换对象。

| 缓存键 | 读取路径 | 生效时机 |
|---|---|---|
| valley.buildings.v1 | mini/facilities/operations.js → installBuildings | 主页载入或进入新战区，续玩使用 run.buildingPack |
| valley.campaign.v2 | battle/season.js → mini/campaign.js 的 enter | 进入新战区，续玩使用 run.mission |

战役字符串最多 65536 个 JS 字符串长度单位。配置无效时客户端可回退随包值。当前这两个入口分别读取，尚不保证跨包原子更新。测试模式会绕过部分解锁与经济检查，发布前需用普通存档验收。

## 2. 建议统一格式，尚未接入

每个条目用一个稳定 ID 命名。运营新增一个复用原有表现和规则的单位，只提交 `<id>.json`。如需要新模型，再交同名 `<id>.js` 到受控的客户端构建流程。可选图标使用透明 PNG，音效使用 MP3。复用图集或音效时不必重新上传。客户端不直接执行运营提交的脚本。

| 通用字段 | 要求 |
|---|---|
| schemaVersion / type | 格式版本固定 1，类别见下表 |
| id / name / revision | 全局唯一英文 ID、显示名、该条目正整数版本 |
| template | 客户端已注册模板，提供基础模型、动画、行为、图标与默认音效。这里使用建议别名，需建立映射 |
| params | 按类型覆盖允许修改的参数，未填项继承模板，未知字段拒绝 |
| modelId | 可选，使用独立模型时写入已随客户端发布的模型 ID |

### 2.1 每类应该上传什么

以下各行可直接打开示例。数值字段使用 JSON 数字，布尔值使用 true 或 false。period、windup 按秒，百分比 10 表示 10%。新模板的最低参数以对应示例为准。

| type 与示例 | 主要参数和模板来源 |
|---|---|
| [building](draft/fireControl.json) | 模型、费用、耐久、数量上限、解锁、效果、升级、音效。building.radar 对应雷达站 |
| [defense](draft/skyBeam.json) | defense.laser 对应激光防空塔。mode 为射击方式，target 为目标层，damage、period、range、radius 为伤害、周期、射程、溅射半径。length、tipExtension、ports 必须与炮口模型一致。level 是图纸门槛，0 表示无门槛 |
| [infantry](draft/pathfinder.json) | infantry.scout 对应侦察兵。factory 填建筑 ID，unlock、cost、population、health、damage、period、range、target、pace 控制生产与战斗。sight 为视野加成。整兵种共用训练等级 |
| [vehicle](draft/hunterMk2.json) | vehicle.tankDestroyer 对应坦克歼击车。增加 hull 底盘、payload 武器、armor 反装甲偏好、stationary 驻停开火。可选 splash、burst、minRange |
| [aircraft](draft/kestrel.json) | aircraft.interceptor 对应截击机。增加 role 飞行任务、hull 机型、payload 挂载。复用起飞、巡逻、拦截与返航逻辑 |
| [enemy](draft/ironHound.json) | enemy.hound 对应四足机械犬。faction、air、hp、damage、period、reach、speed、windup、sound 控制阵营、空地与战斗。threat、tip、counter、analysis 供图鉴显示 |
| [boss](draft/duskCarrier.json) | boss.orbital 对应环轨巨舰。沿用敌军字段，加 weapon 和三个 phases 阶段名。蓄力、扇形命中、部件脱落和阶段行为由模板实现 |
| [map](draft/snowPass.json) | map.snow 对应雪岭回环。style 为地形 0～5，screens 为相对面积 1、2、4，seed 为地图种子，theme 为主题。道路、地形、出生点、寻路、小地图和镜头边界必须从同一地图数据生成 |
| [zone](draft/northGate.json) | zone.generated 对应战役生成器。zone 为战区序号，mapId 关联地图，seed、cash、health、waveCounts 控制难度，specialtyId、bossId 引用敌军和首领 ID |

友军 health 当前对应防护值，不能直接当作敌军 hp。友军 range 是战斗坐标射程，敌军 reach 是原始武器射程，现有 assaultRange 会换算并限制上下界。飞行器与地面载具在当前图鉴都属于 group=3，运营表单可以分开。战斗中使用动态人口上限，最高 120。BOSS 阶段名仅用于展示，不能通过改文字创造新技能。

### 2.2 JS 和资源文件

- [雷达站模型](source/radar.js) 导出默认建模函数和 expand。内置建筑放在 mini/buildings/同名目录，JSON 里的 id、model 与目录同名。slot 只能在末尾追加。执行 npm run buildings:register 生成索引。图标需更新对应图集。
- [激光塔模型](source/laser.js) 使用默认函数和现有 kit。[新塔示例](draft/skyBeam.js) 复用镜头结构并更换颜色。现有防御塔需同时注册 mini/defenses/catalog.js 与 models.js，并核对图集和炮口。只放两个文件还不会自动出现。
- [机械犬模型](source/hound.js) 使用命名导出并依赖共享的 stride.js。敌人还需在 battle/enemies/catalog.js、models.js、战役名单和图鉴中建立映射。扩展敌军目前共用 expansion.json 和 expansion.js。
- 友军基础数值来自 battle/catalog.js、mini/library.js；专精步兵在 mini/specialists.js；载具与飞机在 mini/fleet.js。模型来自 battle/models.js 和 battle/fleetModels.js。当前无法把任意 JS 放入一个目录自动识别。
- 地图生成在 battle/region.js、landscape.js、terrain.js，关卡编排在 battle/campaign.js。已有地图组合不需要每关一份地形 JS。全新地形算法和新技能走客户端版本。
- 新音效需注册 mini/audio/sounds.js 并将 MP3 放到 public/sfx。新卡面要更新图集与索引，当前并无单张远程 PNG 的通用读取入口。

### 2.3 发布顺序

1. 后台生成 [manifest.json](draft/manifest.json)，维护 release、minClientBuild 和每个条目的 type、id、revision、file。示例版本号仅作演示。清单只包含 JSON，JS 由开发人员审核后预装。
2. 校验唯一 ID、引用、依赖环、模型与行为兼容性、音效、波次和版本。模板不存在时拒绝整批启用。新 JS 上线后再提高最低客户端版本。
3. 将运行时按名称索引的兵种、按数字 k 判断的技能和硬编码地图表改为稳定 ID 与模板映射。保留旧存档别名和固定图集位置。新增 ID 不可占用旧编号。
4. 客户端在主页检查清单，完整验证后切换版本。新战区固定整份配置，过小关不切包。失败沿用上一个可用版本。排行榜应区分会影响难度的内容版本。
5. 首批先接友军与防御塔，再接敌军和 BOSS，最后统一地图与战役。将模板解析与资源检查放在加载阶段，战斗循环复用编译好的数据和模型批次。
