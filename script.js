// 全局变量
let currentChart = 'contour';
let currentPlot = null;

// 主题配置
const themes = {
    'light': {
        background: '#ffffff',
        text: '#333333',
        grid: '#e0e0e0',
        primary: '#667eea',
        secondary: '#764ba2'
    },
    'dark': {
        background: '#1f2937',
        text: '#f9fafb',
        grid: '#4b5563',
        primary: '#9ca3af',
        secondary: '#6b7280'
    },
    'future': {
        background: '#0a0e27',
        text: '#e0e7ff',
        grid: '#7c3aed',
        primary: '#a78bfa',
        secondary: '#c084fc'
    },
    'ancient': {
        background: '#f5e6d3',
        text: '#5d4037',
        grid: '#8b4513',
        primary: '#a0522d',
        secondary: '#cd853f'
    }
};

// 图表配置数据
const chartConfigs = {
    contour: {
        title: '等高线图 (Contour Plot) - 气象气压分布',
        description: '展示气象气压场的空间分布情况。等高线图能够清晰地显示气压的高低分布和等值线，帮助理解气象系统的空间特征。通过颜色填充和等值线，可以直观地观察气压梯度和变化趋势。',
        dataType: '气象数据',
        dataPoints: '10,000',
        dimensions: '2D',
        generateData: generateContourData,
        generateDataForModule: function(container, chartType) {
            generateContourData(container, chartType);
        }
    },
    stream: {
        title: '矢量场流线图 (Stream Plot) - 液体涡流模拟',
        description: '模拟液体涡流运动，通过流线图展示流体在不同位置的流速和流向。流线图可以清晰地显示流体的运动模式，包括旋转、涡流和流动路径，是流体动力学分析的重要工具。',
        dataType: '流体力学数据',
        dataPoints: '400',
        dimensions: '2D矢量场',
        generateData: generateStreamData,
        generateDataForModule: function(container, chartType) {
            generateStreamData(container, chartType);
        }
    },
    stem: {
        title: '棉棒图 (Stem Plot) - 股票收益率波动',
        description: '展示连续10天的股票收益率波动情况，棉棒图能够清晰地显示每个时间点的涨跌幅度。正值表示收益，负值表示亏损，垂直的棉棒直观地展示了波动的剧烈程度。',
        dataType: '金融数据',
        dataPoints: '10',
        dimensions: '时间序列',
        generateData: generateStemData,
        generateDataForModule: function(container, chartType) {
            generateStemData(container, chartType);
        }
    },
    dumbbell: {
        title: '哑铃图 (Dumbbell Chart) - 员工培训前后能力对比',
        description: '对比5名员工在培训前后的能力分数变化。哑铃图通过连接线直观地展示变化幅度，红色连接线表示显著提升（超过20分），帮助快速识别培训效果显著的员工。',
        dataType: '培训评估数据',
        dataPoints: '10',
        dimensions: '对比分析',
        generateData: generateDumbbellData,
        generateDataForModule: function(container, chartType) {
            generateDumbbellData(container, chartType);
        }
    },
    gantt: {
        title: '甘特图 (Gantt Chart) - 新产品发布流程',
        description: '展示新产品发布流程中各个任务的时间安排和依赖关系。甘特图是项目管理的核心工具，通过条形图的长度和位置清晰地显示任务的时间跨度和并行关系。',
        dataType: '项目管理数据',
        dataPoints: '5个任务',
        dimensions: '时间进度',
        generateData: generateGanttData,
        generateDataForModule: function(container, chartType) {
            generateGanttData(container, chartType);
        }
    },
    population: {
        title: '人口金字塔 (Population Pyramid) - 城市人口结构',
        description: '展示城市人口的年龄和性别结构，人口金字塔是人口统计学的基础图表。男性人口向左显示，女性人口向右显示，能够直观地反映人口结构特征和发展趋势。',
        dataType: '人口统计数据',
        dataPoints: '10个年龄段',
        dimensions: '人口结构',
        generateData: generatePopulationData,
        generateDataForModule: function(container, chartType) {
            generatePopulationData(container, chartType);
        }
    },
    funnel: {
        title: '漏斗图 (Funnel Chart) - 销售转化漏斗',
        description: '展示从潜在客户到最终成交的销售转化过程。漏斗图清晰地显示了每个环节的客户数量和转化率，帮助识别销售过程中的瓶颈和改进机会。',
        dataType: '销售漏斗数据',
        dataPoints: '5个阶段',
        dimensions: '转化分析',
        generateData: generateFunnelData,
        generateDataForModule: function(container, chartType) {
            generateFunnelData(container, chartType);
        }
    },
    sankey: {
        title: '桑基图 (Sankey Diagram) - 家庭月度收支流向',
        description: '展示家庭收入来源和支出分配的流向关系，桑基图通过流带的宽度表示流量大小，能够直观地显示资源在各个节点之间的流动和分配情况。',
        dataType: '财务流向数据',
        dataPoints: '6个节点',
        dimensions: '流量分析',
        generateData: generateSankeyData,
        generateDataForModule: function(container, chartType) {
            generateSankeyData(container, chartType);
        }
    },
    dendrogram: {
        title: '树状图 (Dendrogram) - 商品相似度聚类',
        description: '基于价格和销量对6种商品进行层次聚类分析。树状图展示了聚类的过程和层次结构，连接线的高度表示相似度距离，帮助识别商品间的自然分组。',
        dataType: '聚类分析数据',
        dataPoints: '6个商品',
        dimensions: '层次结构',
        generateData: generateDendrogramData,
        generateDataForModule: function(container, chartType) {
            generateDendrogramData(container, chartType);
        }
    },
    waffle: {
        title: '华夫饼图 (Waffle Chart) - 大学生课余时间分配',
        description: '以网格形式展示大学生课余时间的分配比例，每个方块代表固定的时间单位。华夫饼图通过直观的网格数量对比，清晰地展示各类活动的时间占比。',
        dataType: '时间分配数据',
        dataPoints: '100个单位',
        dimensions: '比例分析',
        generateData: generateWaffleData,
        generateDataForModule: function(container, chartType) {
            generateWaffleData(container, chartType);
        }
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 初始化主题
    initializeTheme();
    
    // 设置事件监听器
    setupEventListeners();
    
    // 初始化所有图表
    initializeAllCharts();
    
    // 设置默认主题按钮状态
    updateThemeButtons('light');
    
    // 设置默认显示等高线图
    setTimeout(() => {
        console.log('初始化默认图表');
        filterCharts('contour');
        updateChartMenuButtons('contour');
    }, 100);
}

// 初始化主题
function initializeTheme() {
    const savedTheme = localStorage.getItem('chapter8AdvancedTheme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeButtons(savedTheme);
}

// 更新主题按钮状态
function updateThemeButtons(activeTheme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === activeTheme);
    });
    
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === activeTheme);
    });
}

// 更新图表菜单按钮状态
function updateChartMenuButtons(activeChart) {
    document.querySelectorAll('.chart-menu-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.chart === activeChart);
    });
}

// 过滤图表显示
function filterCharts(chartType) {
    console.log('filterCharts 被调用，图表类型:', chartType); // 调试信息
    const chartItems = document.querySelectorAll('.chart-item');
    
    if (chartType === 'all') {
        // 显示并生成所有图表
        chartItems.forEach(item => {
            item.classList.remove('hidden');
            const wrapper = item.querySelector('.plotly-chart-wrapper');
            const itemChartType = item.dataset.chart;
            if (wrapper && chartConfigs[itemChartType]) {
                wrapper.innerHTML = '<div class="loading-text">正在生成图表...</div>';
                setTimeout(() => {
                    try {
                        chartConfigs[itemChartType].generateDataForModule(wrapper, itemChartType);
                    } catch (error) {
                        console.error('图表生成失败:', error);
                        wrapper.innerHTML = '<div class="error">图表生成失败，请刷新重试</div>';
                    }
                }, 100);
            }
        });
    } else {
        // 只显示选中的图表
        chartItems.forEach(item => {
            if (item.dataset.chart === chartType) {
                item.classList.remove('hidden');
                // 立即生成图表
                const wrapper = item.querySelector('.plotly-chart-wrapper');
                if (wrapper) {
                    // 清空容器并显示加载状态
                    wrapper.innerHTML = '<div class="loading-text">正在生成图表...</div>';
                    
                    setTimeout(() => {
                        try {
                            chartConfigs[chartType].generateDataForModule(wrapper, chartType);
                        } catch (error) {
                            console.error('图表生成失败:', error);
                            wrapper.innerHTML = '<div class="error">图表生成失败，请刷新重试</div>';
                        }
                    }, 100);
                }
            } else {
                item.classList.add('hidden');
            }
        });
    }
}

// 初始化所有图表
function initializeAllCharts() {
    // 默认显示所有图表（可以改为只显示第一个或全部隐藏）
    const chartWrappers = document.querySelectorAll('.plotly-chart-wrapper');
    
    chartWrappers.forEach(wrapper => {
        const chartType = wrapper.dataset.chart;
        if (chartType && chartConfigs[chartType]) {
            // 添加加载指示器
            wrapper.innerHTML = '<div class="loading-text">点击菜单生成图表...</div>';
        }
    });
}

// 刷新所有图表
function refreshAllCharts() {
    const chartWrappers = document.querySelectorAll('.plotly-chart-wrapper');
    
    chartWrappers.forEach(wrapper => {
        const chartType = wrapper.dataset.chart;
        if (chartType && chartConfigs[chartType]) {
            // 显示加载状态
            wrapper.innerHTML = '<div class="loading-text">正在刷新图表...</div>';
            
            // 重新生成图表
            setTimeout(() => {
                chartConfigs[chartType].generateDataForModule(wrapper, chartType);
            }, 100);
        }
    });
}

// 保存所有图表
function saveAllCharts() {
    const chartWrappers = document.querySelectorAll('.plotly-chart-wrapper');
    
    chartWrappers.forEach((wrapper, index) => {
        const chartType = wrapper.dataset.chart;
        if (chartType && wrapper.querySelector('.plotly')) {
            setTimeout(() => {
                const chartId = `chart_all_${chartType}_${Date.now()}_${index}`;
                wrapper.id = chartId;
                
                if (window.Plotly) {
                    Plotly.downloadImage(chartId, {
                        format: 'png',
                        width: 1200,
                        height: 800,
                        filename: `数据可视化_${chartType}_${Date.now()}`
                    });
                }
                
                setTimeout(() => {
                    wrapper.removeAttribute('id');
                }, 1000);
            }, index * 200); // 间隔保存，避免浏览器阻塞
        }
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 主题切换按钮
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTheme(this.dataset.theme);
        });
    });

    // 新主题选项
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTheme(this.dataset.theme);
            updateThemeButtons(this.dataset.theme);
        });
    });

    // 图表菜单项点击
    document.querySelectorAll('.chart-menu-item').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('点击了图表:', this.dataset.chart); // 调试信息
            filterCharts(this.dataset.chart);
            updateChartMenuButtons(this.dataset.chart);
        });
    });

    // 操作按钮
    const refreshAllBtn = document.getElementById('refresh-all');
    const saveAllBtn = document.getElementById('save-all');
    const fullscreenBtn = document.getElementById('fullscreen-mode');
    
    if (refreshAllBtn) {
        refreshAllBtn.addEventListener('click', refreshAllCharts);
    }
    
    if (saveAllBtn) {
        saveAllBtn.addEventListener('click', saveAllCharts);
    }
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    // 全屏模式退出监听
    document.addEventListener('fullscreenchange', handleFullscreenChange);
}

// 切换主题
function switchTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('chapter8AdvancedTheme', theme);
    updateThemeButtons(theme);
    
    // 重新加载图表以应用新主题
    loadChart(currentChart);
}

// 切换图表
function switchChart(chartType) {
    currentChart = chartType;
    
    // 更新模块状态
    document.querySelectorAll('.chart-module').forEach(module => {
        module.classList.toggle('active', module.dataset.chart === chartType);
    });
    
    // 自动展开并加载图表
    const targetModule = document.querySelector(`[data-chart="${chartType}"]`);
    if (targetModule) {
        expandModule(targetModule);
        loadChartInModule(targetModule, chartType);
    }
}

// 切换图表模块显示/隐藏
function toggleChartModule(module) {
    const chartContainer = module.querySelector('.chart-container');
    const toggleBtn = module.querySelector('.toggle-btn');
    
    if (chartContainer.style.display === 'none' || !chartContainer.style.display) {
        expandModule(module);
    } else {
        collapseModule(module);
    }
}

// 展开模块
function expandModule(module) {
    const chartContainer = module.querySelector('.chart-container');
    const toggleBtn = module.querySelector('.toggle-btn');
    
    chartContainer.style.display = 'block';
    toggleBtn.classList.add('active');
    
    const chartType = module.dataset.chart;
    if (!chartContainer.querySelector('.plotly-chart-wrapper').hasChildNodes()) {
        loadChartInModule(module, chartType);
    }
}

// 收起模块
function collapseModule(module) {
    const chartContainer = module.querySelector('.chart-container');
    const toggleBtn = module.querySelector('.toggle-btn');
    
    chartContainer.style.display = 'none';
    toggleBtn.classList.remove('active');
}

// 刷新图表模块
function refreshChartModule(module, chartType) {
    const loadingIndicator = module.querySelector('.loading-indicator');
    const chartContainer = module.querySelector('.chart-container');
    
    // 显示加载状态
    loadingIndicator.style.display = 'flex';
    chartContainer.style.display = 'none';
    
    // 清除现有图表
    const chartWrapper = chartContainer.querySelector('.plotly-chart-wrapper');
    chartWrapper.innerHTML = '';
    
    // 重新生成图表
    setTimeout(() => {
        loadingIndicator.style.display = 'none';
        chartContainer.style.display = 'block';
        loadChartInModule(module, chartType);
    }, 1000);
}

// 保存图表模块
function saveChartModule(module, chartType) {
    const chartWrapper = module.querySelector('.plotly-chart-wrapper');
    const chartId = `chart_${chartType}_${Date.now()}`;
    
    // 临时给图表容器设置ID以供下载使用
    chartWrapper.id = chartId;
    
    // 使用Plotly下载功能
    if (window.Plotly) {
        Plotly.downloadImage(chartId, {
            format: 'png',
            width: 1200,
            height: 800,
            filename: `数据可视化_${chartType}_${Date.now()}`
        });
    }
    
    // 清除临时ID
    setTimeout(() => {
        chartWrapper.removeAttribute('id');
    }, 1000);
}

// 在模块中加载图表
function loadChartInModule(module, chartType) {
    const config = chartConfigs[chartType];
    const chartWrapper = module.querySelector('.plotly-chart-wrapper');
    
    // 创建图表容器
    chartWrapper.innerHTML = `<div class="temp-chart" style="width: 100%; height: 400px;"></div>`;
    const tempChart = chartWrapper.querySelector('.temp-chart');
    
    // 延迟生成图表
    setTimeout(() => {
        try {
            config.generateDataForModule(tempChart, chartType);
        } catch (error) {
            console.error('图表生成失败:', error);
            chartWrapper.innerHTML = '<div class="error">图表生成失败，请刷新重试</div>';
        }
    }, 100);
}

// 展开所有模块
function expandAllModules() {
    document.querySelectorAll('.chart-module').forEach(module => {
        expandModule(module);
    });
}

// 收起所有模块
function collapseAllModules() {
    document.querySelectorAll('.chart-module').forEach(module => {
        collapseModule(module);
    });
}

// 刷新所有模块
function refreshAllModules() {
    document.querySelectorAll('.chart-module').forEach(module => {
        const chartType = module.dataset.chart;
        refreshChartModule(module, chartType);
    });
}

// 渲染图表的辅助函数
function renderChart(plotlyData, layout, config = {}) {
    const defaultConfig = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    const finalConfig = { ...defaultConfig, ...config };
    
    console.log('renderChart 被调用，创建临时容器');
    
    // 创建临时容器
    const tempContainer = document.createElement('div');
    tempContainer.style.width = '100%';
    tempContainer.style.height = '600px';
    
    // 找到第一个可用的图表容器
    const availableWrapper = document.querySelector('.plotly-chart-wrapper');
    if (availableWrapper) {
        availableWrapper.appendChild(tempContainer);
        
        setTimeout(() => {
            try {
                console.log('Plotly.newPlot 到临时容器');
                Plotly.newPlot(tempContainer, plotlyData, layout, finalConfig);
                console.log('Plotly.newPlot 成功');
            } catch (error) {
                console.error('图表渲染失败:', error);
                availableWrapper.innerHTML = '<div class="error">图表生成失败，请刷新重试</div>';
            }
        }, 50);
    } else {
        console.error('没有可用的图表容器');
    }
}

// 在指定容器中渲染图表（用于模块化布局）
function renderChartInContainer(container, plotlyData, layout, config = {}) {
    const defaultConfig = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    const finalConfig = { ...defaultConfig, ...config };
    
    // 检查容器是否有效
    if (!container) {
        console.error('容器不存在');
        return;
    }
    
    console.log('开始渲染图表到容器:', container);
    console.log('数据长度:', plotlyData.length);
    console.log('布局标题:', layout.title);
    
    // 清空容器内容
    container.innerHTML = '';
    
    // 延迟渲染以避免DOM冲突
    setTimeout(() => {
        try {
            console.log('Plotly.newPlot 调用...');
            Plotly.newPlot(container, plotlyData, layout, finalConfig);
            console.log('Plotly.newPlot 成功');
        } catch (error) {
            console.error('图表渲染失败:', error);
            container.innerHTML = '<div class="error">图表生成失败，请刷新重试</div>';
        }
    }, 50);
}

// 加载图表
function loadChart(chartType) {
    const config = chartConfigs[chartType];
    
    // 更新标题和描述
    document.getElementById('chart-title').textContent = config.title;
    document.getElementById('chart-description').textContent = config.description;
    
    // 更新数据信息
    document.getElementById('data-type').textContent = config.dataType;
    document.getElementById('data-points').textContent = config.dataPoints;
    document.getElementById('data-dimensions').textContent = config.dimensions;
    document.getElementById('update-time').textContent = '实时';
    
    // 显示加载状态
    const container = document.getElementById('chart-container');
    container.innerHTML = '<div class="loading">正在生成图表...</div>';
    
    // 延迟加载以显示加载动画
    setTimeout(() => {
        config.generateData();
    }, 300);
}

// 生成等高线图数据
function generateContourData(container = null, chartType = null) {
    try {
        // 生成网格数据
        const size = 50; // 减少数据点以提高性能
        const x = [];
        const y = [];
        const z = [];
        
        for (let i = 0; i < size; i++) {
            x[i] = -5 + (10 * i / (size - 1));
            y[i] = -5 + (10 * i / (size - 1));
        }
        
        for (let i = 0; i < size; i++) {
            z[i] = [];
            for (let j = 0; j < size; j++) {
                z[i][j] = Math.sin(x[j]) + Math.cos(y[i]) + Math.random() * 0.1;
            }
        }
    
    const theme = getCurrentTheme();
    
    const data = [{
        x: x,
        y: y,
        z: z,
        type: 'contour',
        colorscale: [
            [0, '#1e3a8a'],
            [0.25, '#3b82f6'],
            [0.5, '#93c5fd'],
            [0.75, '#fbbf24'],
            [1, '#dc2626']
        ],
        contours: {
            coloring: 'heatmap',
            showlabels: true,
            labelfont: {
                size: 12,
                color: theme.text
            }
        },
        colorbar: {
            title: '气压值',
            titleside: 'right',
            tickmode: 'linear',
            tick0: 0,
            dtick: 0.5,
            len: 0.7,
            y: 0.5
        }
    }];
    
    const layout = {
        title: '气象气压等高线分布图',
        xaxis: {
            title: 'X坐标 (km)',
            gridcolor: theme.grid,
            color: theme.text
        },
        yaxis: {
            title: 'Y坐标 (km)',
            gridcolor: theme.grid,
            color: theme.text
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        margin: {
            l: 60,
            r: 180,
            t: 60,
            b: 60
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false,
        modeBarButtonsToRemove: ['pan2d', 'select2d', 'lasso2d', 'autoScale2d']
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
    
    } catch (error) {
        console.error('等高线图生成失败:', error);
        const errorHtml = '<div class="error">图表生成失败，请刷新重试</div>';
        if (container) {
            container.innerHTML = errorHtml;
        } else {
            document.getElementById('chart-container').innerHTML = errorHtml;
        }
    }
}

// 生成流线图数据
function generateStreamData(container = null, chartType = null) {
    const size = 20;
    const x = [];
    const y = [];
    const u = [];
    const v = [];
    
    for (let i = 0; i < size; i++) {
        x[i] = -3 + (6 * i / (size - 1));
        y[i] = -3 + (6 * i / (size - 1));
    }
    
    for (let i = 0; i < size; i++) {
        u[i] = [];
        v[i] = [];
        for (let j = 0; j < size; j++) {
            // 旋转场
            u[i][j] = -y[i];
            v[i][j] = x[j];
            
            // 添加一些扰动
            u[i][j] += Math.random() * 0.2 - 0.1;
            v[i][j] += Math.random() * 0.2 - 0.1;
        }
    }
    
    const theme = getCurrentTheme();
    
    // 计算速度大小用于颜色映射
    const speed = [];
    for (let i = 0; i < size; i++) {
        speed[i] = [];
        for (let j = 0; j < size; j++) {
            speed[i][j] = Math.sqrt(u[i][j] ** 2 + v[i][j] ** 2);
        }
    }
    
    const data = [{
        type: 'scatter',
        mode: 'markers',
        x: [].concat(...x),
        y: [].concat(...y),
        marker: {
            size: 8,
            color: [].concat(...speed),
            colorscale: 'Viridis',
            showscale: true,
            colorbar: {
                title: '流速',
                titleside: 'right'
            }
        }
    }];
    
    // 添加流线
    const streamlines = [];
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const startX = -2.5 + i * 0.8;
            const startY = -2.5 + j * 0.8;
            const lineX = [startX];
            const lineY = [startY];
            
            // 简单的流线追踪
            let currentX = startX;
            let currentY = startY;
            for (let step = 0; step < 20; step++) {
                const u_val = -currentY;
                const v_val = currentX;
                currentX += u_val * 0.1;
                currentY += v_val * 0.1;
                
                if (Math.abs(currentX) > 3 || Math.abs(currentY) > 3) break;
                
                lineX.push(currentX);
                lineY.push(currentY);
            }
            
            streamlines.push({
                type: 'scatter',
                mode: 'lines',
                x: lineX,
                y: lineY,
                line: {
                    color: '#60a5fa',
                    width: 2
                },
                hoverinfo: 'none'
            });
        }
    }
    
    const allData = [...streamlines, ...data];
    
    const layout = {
        title: '液体涡流流线图',
        xaxis: {
            title: 'X坐标',
            gridcolor: theme.grid,
            color: theme.text,
            range: [-3, 3]
        },
        yaxis: {
            title: 'Y坐标',
            gridcolor: theme.grid,
            color: theme.text,
            range: [-3, 3],
            scaleanchor: 'x'
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        showlegend: false,
        margin: {
            l: 60,
            r: 180,
            t: 60,
            b: 60
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, allData, layout, config);
    } else {
        renderChart(allData, layout, config);
    }
}

// 生成棉棒图数据
function generateStemData(container = null, chartType = null) {
    const days = ['第1天', '第2天', '第3天', '第4天', '第5天', '第6天', '第7天', '第8天', '第9天', '第10天'];
    const fluctuations = [1.2, -0.5, 0.8, 2.3, -1.5, -0.2, 1.0, 3.5, -2.0, 0.0];
    
    const theme = getCurrentTheme();
    
    // 分离正值和负值
    const positiveFluctuations = fluctuations.map(val => val > 0 ? val : 0);
    const negativeFluctuations = fluctuations.map(val => val < 0 ? val : 0);
    
    const data = [
        {
            type: 'bar',
            x: days,
            y: positiveFluctuations,
            name: '正收益',
            marker: {
                color: '#22c55e'
            }
        },
        {
            type: 'bar',
            x: days,
            y: negativeFluctuations,
            name: '负收益',
            marker: {
                color: '#ef4444'
            }
        }
    ];
    
    const layout = {
        title: '股票日收益率波动',
        xaxis: {
            title: '日期',
            gridcolor: theme.grid,
            color: theme.text
        },
        yaxis: {
            title: '收益率 (%)',
            gridcolor: theme.grid,
            color: theme.text,
            zeroline: true,
            zerolinecolor: theme.text,
            zerolinewidth: 2
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        barmode: 'relative',
        margin: {
            l: 100,
            r: 150,
            t: 60,
            b: 60
        },
        legend: {
            x: 1.02,
            y: 0.5,
            xanchor: 'left',
            yanchor: 'middle',
            orientation: 'v'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成哑铃图数据
function generateDumbbellData(container = null, chartType = null) {
    const employees = ['张三', '李四', '王五', '赵六', '孙七'];
    const beforeTraining = [60, 72, 55, 80, 65];
    const afterTraining = [85, 75, 88, 82, 90];
    
    const theme = getCurrentTheme();
    
    const data = [];
    
    // 添加连接线
    for (let i = 0; i < employees.length; i++) {
        const improvement = afterTraining[i] - beforeTraining[i];
        const lineColor = improvement > 20 ? '#ef4444' : '#6b7280';
        const lineWidth = improvement > 20 ? 3 : 2;
        
        data.push({
            type: 'scatter',
            x: [beforeTraining[i], afterTraining[i]],
            y: [employees[i], employees[i]],
            mode: 'lines',
            line: {
                color: lineColor,
                width: lineWidth
            },
            showlegend: false,
            hoverinfo: 'none'
        });
    }
    
    // 添加培训前数据点
    data.push({
        type: 'scatter',
        x: beforeTraining,
        y: employees,
        mode: 'markers',
        name: '培训前',
        marker: {
            color: '#3b82f6',
            size: 12,
            symbol: 'circle'
        }
    });
    
    // 添加培训后数据点
    data.push({
        type: 'scatter',
        x: afterTraining,
        y: employees,
        mode: 'markers',
        name: '培训后',
        marker: {
            color: '#10b981',
            size: 12,
            symbol: 'circle'
        }
    });
    
    const layout = {
        title: '员工培训效果对比',
        xaxis: {
            title: '能力分数',
            gridcolor: theme.grid,
            color: theme.text,
            range: [0, 100]
        },
        yaxis: {
            title: '员工',
            gridcolor: theme.grid,
            color: theme.text,
            categoryorder: 'array',
            categoryarray: employees
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        margin: {
            l: 80,
            r: 100,
            t: 60,
            b: 80
        },
        legend: {
            x: 0.95,
            y: 0.5,
            xanchor: 'left',
            yanchor: 'middle',
            orientation: 'v'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成甘特图数据
function generateGanttData(container = null, chartType = null) {
    const tasks = ['市场调研', '产品设计', '原型开发', '内部测试', '正式发布'];
    const startDays = [1, 5, 10, 20, 28];
    const durations = [4, 5, 10, 7, 2];
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
    
    const theme = getCurrentTheme();
    
    const data = [{
        type: 'bar',
        y: tasks,
        x: durations,
        base: startDays,
        orientation: 'h',
        marker: {
            color: colors,
            line: {
                color: theme.text,
                width: 1
            }
        },
        text: durations.map(d => `${d}天`),
        textposition: 'inside',
        hoverinfo: 'x+y'
    }];
    
    const layout = {
        title: '新产品发布项目甘特图',
        xaxis: {
            title: '项目天数',
            gridcolor: theme.grid,
            color: theme.text,
            range: [0, 32],
            titlefont: {
                size: 12
            },
            tickfont: {
                size: 10
            }
        },
        yaxis: {
            title: '任务',
            gridcolor: theme.grid,
            color: theme.text,
            categoryorder: 'array',
            categoryarray: tasks
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        margin: {
            l: 100,
            r: 40,
            t: 60,
            b: 60
        },
        showlegend: false
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成人口金字塔数据
function generatePopulationData(container = null, chartType = null) {
    const ageGroups = ['0-19岁', '20-29岁', '30-39岁', '40-49岁', '50岁以上'];
    const malePopulation = [10, 35, 40, 20, 15];
    const femalePopulation = [9, 30, 38, 18, 16];
    
    const theme = getCurrentTheme();
    
    // 男性数据（向左显示，设为负值）
    const data = [
        {
            type: 'bar',
            y: ageGroups,
            x: malePopulation.map(x => -x),
            name: '男性',
            orientation: 'h',
            marker: {
                color: '#60a5fa'
            }
        },
        {
            type: 'bar',
            y: ageGroups,
            x: femalePopulation,
            name: '女性',
            orientation: 'h',
            marker: {
                color: '#f472b6'
            }
        }
    ];
    
    const layout = {
        title: '城市人口年龄结构金字塔',
        xaxis: {
            title: '人口数量（万人）',
            gridcolor: theme.grid,
            color: theme.text,
            tickvals: [-40, -30, -20, -10, 0, 10, 20, 30, 40],
            ticktext: ['40', '30', '20', '10', '0', '10', '20', '30', '40'],
            titlefont: {
                size: 12
            },
            tickfont: {
                size: 10
            },
            automargin: true
        },
        yaxis: {
            title: '年龄组',
            gridcolor: theme.grid,
            color: theme.text,
            categoryorder: 'array',
            categoryarray: ageGroups.reverse(),
            automargin: true,
            tickfont: {
                size: 11
            },
            titlefont: {
                size: 12
            }
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        barmode: 'relative',
        barnorm: '',
        margin: {
            l: 120,
            r: 80,
            t: 60,
            b: 60
        },
        legend: {
            x: 0.5,
            y: 1.05,
            orientation: 'h',
            xanchor: 'center',
            yanchor: 'bottom'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成漏斗图数据
function generateFunnelData(container = null, chartType = null) {
    const stages = ['潜在客户', '初步沟通', '方案演示', '商务谈判', '赢单'];
    const counts = [5000, 2500, 1000, 500, 200];
    const percentages = counts.map((count, index) => 
        ((count / counts[0]) * 100).toFixed(1)
    );
    
    const theme = getCurrentTheme();
    
    const data = [{
        type: 'funnel',
        y: stages,
        x: counts,
        text: stages.map((stage, index) => `${stage}: ${counts[index]}人 (${percentages[index]}%)`),
        marker: {
            color: ['#2c3e50', '#3498db', '#9b59b6', '#e74c3c', '#f39c12'],
            line: {
                color: theme.text,
                width: 2
            }
        },
        textinfo: 'value+percent initial',
        textposition: 'inside',
        hoverinfo: 'x+y+text'
    }];
    
    const layout = {
        title: '销售转化漏斗分析',
        xaxis: {
            title: '客户数量',
            gridcolor: theme.grid,
            color: theme.text
        },
        yaxis: {
            gridcolor: theme.grid,
            color: theme.text,
            automargin: true
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text,
            size: 12
        },
        margin: {
            l: 200,
            r: 80,
            t: 80,
            b: 80
        },
        showlegend: false,
        funnelmode: 'stack'
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成桑基图数据
function generateSankeyData(container = null, chartType = null) {
    const theme = getCurrentTheme();
    
    const data = [{
        type: 'sankey',
        orientation: 'h',
        node: {
            pad: 15,
            thickness: 20,
            line: {
                color: theme.text,
                width: 0.5
            },
            label: ['工资', '奖金', '房租', '餐饮', '交通', '储蓄'],
            color: ['#22c55e', '#22c55e', '#ef4444', '#ef4444', '#ef4444', '#3b82f6']
        },
        link: {
            source: [0, 0, 1, 1],
            target: [2, 3, 4, 5],
            value: [4000, 3000, 1000, 4000],
            color: [
                'rgba(34, 197, 94, 0.5)',
                'rgba(34, 197, 94, 0.5)',
                'rgba(34, 197, 94, 0.5)',
                'rgba(34, 197, 94, 0.5)'
            ]
        }
    }];
    
    const layout = {
        title: '家庭月度收支流向图',
        font: {
            color: theme.text,
            size: 12
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        margin: {
            l: 150,
            r: 150,
            t: 80,
            b: 80
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, data, layout, config);
    } else {
        renderChart(data, layout, config);
    }
}

// 生成树状图数据
function generateDendrogramData(container = null, chartType = null) {
    const products = ['商品A', '商品B', '商品C', '商品D', '商品E', '商品F'];
    const priceData = [50, 80, 45, 75, 55, 70];
    const salesData = [200, 150, 180, 120, 190, 130];
    
    const theme = getCurrentTheme();
    
    // 创建散点图表示商品位置
    const productColors = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899'];
    
    // 为每个商品创建单独的散点
    const data = products.map((product, index) => ({
        type: 'scatter',
        x: [priceData[index]],
        y: [salesData[index]],
        mode: 'markers',
        marker: {
            size: 15,
            color: productColors[index % productColors.length],
            line: {
                color: theme.text,
                width: 1
            }
        },
        name: product,
        hoverinfo: 'x+y+name'
    }));
    
    // 添加聚类连线（模拟层次聚类的连接）
    const clusterLinks = [
        {x: [50, 45], y: [200, 180]},    // A-C聚类
        {x: [80, 70], y: [150, 130]},    // B-F聚类
        {x: [75, 70], y: [120, 130]},    // D-F聚类
        {x: [55, 50], y: [190, 200]},    // E-A聚类
    ];
    
    clusterLinks.forEach((link, index) => {
        data.push({
            type: 'scatter',
            x: link.x,
            y: link.y,
            mode: 'lines',
            line: {
                color: '#ef4444',
                width: 2,
                dash: 'dash'
            },
            showlegend: false,
            hoverinfo: 'none'
        });
    });
    
    const allData = data;
    
    const layout = {
        title: '商品相似度聚类分析',
        xaxis: {
            title: '价格（元）',
            gridcolor: theme.grid,
            color: theme.text,
            range: [40, 85]
        },
        yaxis: {
            title: '销量（件）',
            gridcolor: theme.grid,
            color: theme.text,
            range: [110, 210]
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        margin: {
            l: 100,
            r: 150,
            t: 120,
            b: 120
        },
        legend: {
            x: 1.02,
            y: 0.5,
            xanchor: 'left',
            yanchor: 'middle',
            orientation: 'v'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, allData, layout, config);
    } else {
        renderChart(allData, layout, config);
    }
}

// 生成华夫饼图数据
function generateWaffleData(container = null, chartType = null) {
    const timeAllocation = {
        '社团活动': 30,
        '兼职': 20,
        '自习': 40,
        '娱乐': 10
    };
    
    const theme = getCurrentTheme();
    const colors = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b'];
    
    // 创建10x10的网格
    const gridSize = 10;
    const totalSquares = gridSize * gridSize;
    
    let x = [];
    let y = [];
    let squareColors = [];
    let hoverText = [];
    
    let currentSquare = 0;
    let categoryIndex = 0;
    
    for (let category in timeAllocation) {
        const squares = Math.round((timeAllocation[category] / 100) * totalSquares);
        
        for (let i = 0; i < squares && currentSquare < totalSquares; i++) {
            const row = Math.floor(currentSquare / gridSize);
            const col = currentSquare % gridSize;
            
            x.push(col);
            y.push(row);
            squareColors.push(colors[categoryIndex]);
            hoverText.push(`${category}: ${timeAllocation[category]}%`);
            
            currentSquare++;
        }
        categoryIndex++;
    }
    
    const data = [{
        type: 'scatter',
        x: x,
        y: y,
        mode: 'markers',
        marker: {
            size: 20,
            color: squareColors,
            line: {
                color: theme.text,
                width: 1
            }
        },
        text: hoverText,
        hoverinfo: 'text',
        showlegend: false
    }];
    
    // 添加图例
    const legendData = Object.keys(timeAllocation).map((category, index) => ({
        type: 'scatter',
        x: [null],
        y: [null],
        mode: 'markers',
        marker: {
            size: 20,
            color: colors[index]
        },
        name: `${category}: ${timeAllocation[category]}%`,
        showlegend: true
    }));
    
    const allData = [...data, ...legendData];
    
    const layout = {
        title: '大学生课余时间分配华夫饼图',
        xaxis: {
            gridcolor: theme.grid,
            color: theme.text,
            range: [-0.5, gridSize - 0.5],
            tickvals: [],
            showticklabels: false
        },
        yaxis: {
            gridcolor: theme.grid,
            color: theme.text,
            range: [-0.5, gridSize - 0.5],
            tickvals: [],
            showticklabels: false
        },
        paper_bgcolor: theme.background,
        plot_bgcolor: theme.background,
        font: {
            color: theme.text
        },
        margin: {
            l: 20,
            r: 250,
            t: 60,
            b: 20
        },
        aspectmode: 'square',
        legend: {
            x: 1.02,
            y: 0.5,
            xanchor: 'left',
            yanchor: 'middle',
            orientation: 'v'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false
    };
    
    if (container) {
        renderChartInContainer(container, allData, layout, config);
    } else {
        renderChart(allData, layout, config);
    }
}

// 获取当前主题
function getCurrentTheme() {
    const themeName = document.body.getAttribute('data-theme') || 'light';
    return themes[themeName];
}

// 下载图表
function downloadChart() {
    Plotly.downloadImage('plotly-chart', {
        format: 'png',
        width: 1200,
        height: 800,
        filename: `chapter8_${currentChart}_${Date.now()}`
    });
}

// 切换全屏
function toggleFullscreen() {
    const container = document.getElementById('chart-container');
    
    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(err => {
            console.error('无法进入全屏模式:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// 处理全屏变化
function handleFullscreenChange() {
    const container = document.getElementById('chart-container');
    
    if (document.fullscreenElement) {
        container.classList.add('fullscreen');
        // 重新调整图表大小
        Plotly.Plots.resize('plotly-chart');
    } else {
        container.classList.remove('fullscreen');
        // 重新调整图表大小
        Plotly.Plots.resize('plotly-chart');
    }
}

// 添加主题切换动画
document.head.appendChild(Object.assign(document.createElement('style'), {
    text: `
        @keyframes themeChange {
            0% { opacity: 0.8; transform: scale(0.98); }
            100% { opacity: 1; transform: scale(1); }
        }
        
        .chart-selector-section,
        .chart-display-section {
            animation: fadeIn 0.6s ease;
        }
    `
}));

// 导出功能供其他模块使用
window.Chapter8AdvancedViz = {
    switchTheme,
    switchChart,
    loadChart,
    chartConfigs,
    themes
};