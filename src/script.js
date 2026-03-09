// 全局变量
let currentData = {};
let isOnline = navigator.onLine;

// 颜色配置
const colors = {
    primary: '#1890ff',
    secondary: '#52c41a',
    warning: '#faad14',
    danger: '#f5222d',
    important: '#13c2c2',
    chartColors: ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#13c2c2', '#fa8c16', '#eb2f96', '#a0d911', '#fa541c']
};

// 静态数据
const staticData = {
    "2026-01": {
        importantMetrics: {
            connectionRate: { value: 99.63, trend: 0.0 },
            satisfactionRate: { value: 98.32, trend: 0.0 }
        },
        consultation: {
            total: 40548,
            hotline: 35041,
            online: 4953,
            message: 543,
            insuranceProcessing: 454,
            healthService: 11,
            calculationReview: 2973
        },
        staffWorkHours: {
            totalStaff: 40,
            primaryWork: 50,
            supportWork: 35,
            training: 10,
            breakTime: 5
        },
        hotTopics: [
            { name: '理赔流程咨询', count: 1250, percentage: 15.2 },
            { name: '保险条款解释', count: 1020, percentage: 12.3 },
            { name: '保费缴纳方式', count: 890, percentage: 10.7 }
        ],
        mobileCounter: {
            total: 7330,
            videoBusiness: {
                customerInitiated: 3285,
                agentInitiated: 34
            },
            audit: {
                manualAudit: 3457,
                electronicSignatureAudit: 282
            },
            twoItems: {
                newTickets: 236,
                video回访: 0,
                submittedMaintenance: 18,
                completedMaintenance: 18
            }
        }
    },
    "2026-02": {
        importantMetrics: {
            connectionRate: { value: 98.76, trend: -0.87 },
            satisfactionRate: { value: 98.49, trend: 0.17 }
        },
        consultation: {
            total: 28982,
            hotline: 24239,
            online: 4225,
            message: 506,
            insuranceProcessing: 290,
            healthService: 12,
            calculationReview: 2984
        },
        staffWorkHours: {
            totalStaff: 40,
            primaryWork: 50,
            supportWork: 35,
            training: 10,
            breakTime: 5
        },
        hotTopics: [
            { name: '理赔流程咨询', count: 980, percentage: 14.5 },
            { name: '保险条款解释', count: 850, percentage: 12.5 },
            { name: '保单查询', count: 720, percentage: 10.6 }
        ],
        mobileCounter: {
            total: 5967,
            videoBusiness: {
                customerInitiated: 2970,
                agentInitiated: 16
            },
            audit: {
                manualAudit: 2630,
                electronicSignatureAudit: 160
            },
            twoItems: {
                newTickets: 150,
                video回访: 0,
                submittedMaintenance: 23,
                completedMaintenance: 18
            }
        }
    },
    "2026-year": {
        importantMetrics: {
            connectionRate: { value: 99.27, trend: 0.0 },
            satisfactionRate: { value: 98.39, trend: 0.0 }
        },
        consultation: {
            total: 69530,
            hotline: 59280,
            online: 9178,
            message: 1049,
            insuranceProcessing: 744,
            healthService: 23,
            calculationReview: 5957
        },
        staffWorkHours: {
            totalStaff: 40,
            primaryWork: 50,
            supportWork: 35,
            training: 10,
            breakTime: 5
        },
        hotTopics: [
            { name: '理赔流程咨询', count: 2230, percentage: 14.9 },
            { name: '保险条款解释', count: 1870, percentage: 12.5 },
            { name: '保费缴纳方式', count: 1610, percentage: 10.7 }
        ],
        mobileCounter: {
            total: 13297,
            videoBusiness: {
                customerInitiated: 6255,
                agentInitiated: 50
            },
            audit: {
                manualAudit: 6087,
                electronicSignatureAudit: 442
            },
            twoItems: {
                newTickets: 386,
                video回访: 0,
                submittedMaintenance: 41,
                completedMaintenance: 36
            }
        }
    }
};

// 初始化函数
function init() {
    console.log('开始初始化看板');
    
    // 加载保存的主题
    loadSavedTheme();
    console.log('主题加载完成');
    
    // 初始化时间范围选择器
    initTimeRangeSelector();
    console.log('时间范围选择器初始化完成');
    
    // 加载初始数据
    loadData('2026-02'); // 默认加载最近的月份数据
    console.log('初始数据加载完成:', currentData);
    
    // 初始化路由
    initRouter();
    console.log('路由初始化完成');
    
    // 更新指标
    updateMetrics();
    console.log('指标更新完成');
    
    // 绑定事件监听器
    bindEventListeners();
    console.log('事件监听器绑定完成');
    
    // 监控网络状态
    monitorNetworkStatus();
    console.log('网络状态监控启动');
    
    // 页面可见性API
    document.addEventListener('visibilitychange', handleVisibilityChange);
    console.log('页面可见性API绑定完成');
    
    // 检查ECharts是否加载完成
    console.log('检查ECharts是否加载:', typeof echarts !== 'undefined');
    if (typeof echarts !== 'undefined') {
        // 更新图表（直接在函数内部初始化图表）
        console.log('开始更新图表数据');
        try {
            updateCharts();
            console.log('图表数据更新完成');
        } catch (error) {
            console.error('图表更新失败:', error);
            // 使用降级方案
            console.log('使用降级方案显示图表');
            useFallbackCharts();
        }
    } else {
        console.log('ECharts未加载，等待1秒后重试');
        // 等待ECharts加载
        setTimeout(() => {
            console.log('重试检查ECharts:', typeof echarts !== 'undefined');
            if (typeof echarts !== 'undefined') {
                // 更新图表（直接在函数内部初始化图表）
                console.log('开始更新图表数据');
                try {
                    updateCharts();
                    console.log('图表数据更新完成');
                } catch (error) {
                    console.error('图表更新失败:', error);
                    // 使用降级方案
                    console.log('使用降级方案显示图表');
                    useFallbackCharts();
                }
            } else {
                console.error('ECharts库加载失败');
                // ECharts不可用时，使用降级方案
                console.log('使用降级方案显示图表');
                useFallbackCharts();
            }
        }, 1000);
    }
}

// 初始化路由
function initRouter() {
    // 处理初始路由
    handleRoute();
    
    // 监听路由变化
    window.addEventListener('hashchange', handleRoute);
}

// 处理路由
function handleRoute() {
    const hash = window.location.hash.substring(1) || 'operation-center';
    
    // 隐藏所有页面
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示当前页面
    const currentPage = document.getElementById(hash);
    if (currentPage) {
        currentPage.classList.add('active');
        console.log('页面切换成功:', hash);
    } else {
        console.error('目标页面不存在:', hash);
    }
    
    // 更新导航链接状态
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === `#${hash}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // 更新数据和图表
    updateMetrics();
    updateCharts();
}

// 初始化时间范围选择器
function initTimeRangeSelector() {
    const timeRangeSelect = document.getElementById('timeRange');
    if (timeRangeSelect) {
        // 设置默认值为最近的月份
        timeRangeSelect.value = '2026-02';
    }
}

// 加载数据
function loadData(timeKey) {
    currentData = staticData[timeKey] || staticData['2026-02'];
    currentData.timeKey = timeKey;
}

// 加载保存的主题
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const themeButton = document.getElementById('themeToggle');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeButton) {
            themeButton.textContent = '浅色模式';
        }
    } else {
        body.classList.remove('dark-mode');
        if (themeButton) {
            themeButton.textContent = '深色模式';
        }
    }
}

// 更新指标
function updateMetrics() {
    // 更新重要指标
    if (document.getElementById('connectionRate')) {
        updateMetric('connectionRate', currentData.importantMetrics.connectionRate.value, currentData.importantMetrics.connectionRate.trend, '%');
    }
    if (document.getElementById('satisfactionRate')) {
        updateMetric('satisfactionRate', currentData.importantMetrics.satisfactionRate.value, currentData.importantMetrics.satisfactionRate.trend, '%');
    }
    
    // 更新咨询服务指标
    if (document.getElementById('totalConsultation')) {
        document.getElementById('totalConsultation').textContent = currentData.consultation.total;
    }
    if (document.getElementById('hotlineService')) {
        document.getElementById('hotlineService').textContent = currentData.consultation.hotline;
    }
    if (document.getElementById('onlineService')) {
        document.getElementById('onlineService').textContent = currentData.consultation.online;
    }
    if (document.getElementById('messageService')) {
        document.getElementById('messageService').textContent = currentData.consultation.message;
    }
    if (document.getElementById('insuranceProcessing')) {
        document.getElementById('insuranceProcessing').textContent = currentData.consultation.insuranceProcessing;
    }
    if (document.getElementById('healthService')) {
        document.getElementById('healthService').textContent = currentData.consultation.healthService;
    }
    if (document.getElementById('calculationReview')) {
        document.getElementById('calculationReview').textContent = currentData.consultation.calculationReview;
    }
    
    // 更新人员工时指标
    if (document.getElementById('primaryWorkHours')) {
        document.getElementById('primaryWorkHours').textContent = `${currentData.staffWorkHours.primaryWork}%`;
    }
    if (document.getElementById('supportWorkHours')) {
        document.getElementById('supportWorkHours').textContent = `${currentData.staffWorkHours.supportWork}%`;
    }
    if (document.getElementById('trainingHours')) {
        document.getElementById('trainingHours').textContent = `${currentData.staffWorkHours.training}%`;
    }
    if (document.getElementById('breakTime')) {
        document.getElementById('breakTime').textContent = `${currentData.staffWorkHours.breakTime}%`;
    }
    
    // 更新热点问题
    if (document.getElementById('hotTopic1')) {
        updateHotTopics();
    }
    
    // 更新移动柜面数据
    updateMobileCounterData();
}

// 更新热点问题
function updateHotTopics() {
    const hotTopics = currentData.hotTopics;
    for (let i = 0; i < 3; i++) {
        if (hotTopics[i]) {
            if (document.getElementById(`hotTopic${i+1}`)) {
                document.getElementById(`hotTopic${i+1}`).textContent = hotTopics[i].name;
            }
            if (document.getElementById(`hotTopic${i+1}Count`)) {
                document.getElementById(`hotTopic${i+1}Count`).textContent = hotTopics[i].count;
            }
            if (document.getElementById(`hotTopic${i+1}Percentage`)) {
                document.getElementById(`hotTopic${i+1}Percentage`).textContent = `${hotTopics[i].percentage}%`;
            }
        }
    }
}

// 更新单个指标
function updateMetric(id, value, trend, suffix) {
    const element = document.getElementById(id);
    const trendElement = document.getElementById(`${id}Trend`);
    
    if (element) {
        element.textContent = value + suffix;
        
        // 添加预警逻辑
        let isWarning = false;
        
        // 接通率低于98%实时预警
        if (id === 'connectionRate' && value < 98) {
            isWarning = true;
        }
        // 满意率月累计低于98%预警
        if (id === 'satisfactionRate' && value < 98) {
            isWarning = true;
        }
        
        // 更新预警状态
        if (isWarning) {
            element.classList.add('warning');
            // 添加预警图标
            if (!element.querySelector('.warning-icon')) {
                const warningIcon = document.createElement('span');
                warningIcon.className = 'warning-icon';
                warningIcon.textContent = ' ⚠️';
                element.appendChild(warningIcon);
            }
        } else {
            element.classList.remove('warning');
            // 移除预警图标
            const warningIcon = element.querySelector('.warning-icon');
            if (warningIcon) {
                warningIcon.remove();
            }
        }
    }
    
    if (trendElement) {
        if (trend === 0.0) {
            // 当趋势为0.0时，显示"--"，表示没有对比数据
            trendElement.textContent = "--";
            trendElement.className = "trend-value";
        } else {
            const trendSign = trend >= 0 ? '+' : '';
            const trendClass = trend >= 0 ? 'positive' : 'negative';
            trendElement.textContent = `${trendSign}${trend}${suffix}`;
            trendElement.className = `trend-value ${trendClass}`;
        }
    }
}

// 更新图表
function updateCharts() {
    console.log('开始更新图表');
    if (typeof echarts !== 'undefined') {
        try {
            // 更新咨询服务分布图表
            if (document.getElementById('consultationChart')) {
                console.log('更新咨询服务分布图表');
                const chartElement = document.getElementById('consultationChart');
                
                // 确保图表容器有正确的尺寸
                chartElement.style.width = '100%';
                chartElement.style.height = '400px';
                
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const consultationData = [
                    { name: '热线服务', value: currentData.consultation.hotline },
                    { name: '在线服务', value: currentData.consultation.online },
                    { name: '留言服务', value: currentData.consultation.message },
                    { name: '电话保全处理', value: currentData.consultation.insuranceProcessing },
                    { name: '健康增值服务', value: currentData.consultation.healthService },
                    { name: '计算答疑复核', value: currentData.consultation.calculationReview }
                ];
                
                // 先销毁可能存在的实例
                const existingChart = echarts.getInstanceByDom(chartElement);
                if (existingChart) {
                    existingChart.dispose();
                }
                
                const consultationChart = echarts.init(chartElement);
                consultationChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        textStyle: {
                            color: '#333333'
                        }
                    },
                    legend: {
                        orient: 'horizontal',
                        bottom: 10,
                        textStyle: {
                            color: textColor,
                            fontSize: 12
                        },
                        formatter: function(name) {
                            const item = consultationData.find(item => item.name === name);
                            const total = consultationData.reduce((sum, item) => sum + item.value, 0);
                            const percentage = ((item.value / total) * 100).toFixed(2);
                            return `${name} ${percentage}%`;
                        },
                        data: consultationData.map(item => item.name)
                    },
                    series: [
                        {
                            name: '咨询服务',
                            type: 'pie',
                            radius: ['40%', '70%'],
                            center: ['50%', '45%'],
                            avoidLabelOverlap: false,
                            itemStyle: {
                                borderRadius: 10,
                                borderColor: backgroundColor,
                                borderWidth: 2
                            },
                            label: {
                                show: true,
                                position: 'center',
                                color: textColor,
                                formatter: function(params) {
                                    return `${params.name}\n${params.value} (${params.percent.toFixed(2)}%)`;
                                }
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: '18',
                                    fontWeight: 'bold',
                                    color: textColor
                                },
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            labelLine: {
                                show: false
                            },
                            animationType: 'scale',
                            animationEasing: 'elasticOut',
                            animationDelay: function(idx) {
                                return Math.random() * 200;
                            },
                            data: consultationData
                        }
                    ]
                });
                
                // 调整图表大小以适应容器
                setTimeout(() => {
                    consultationChart.resize();
                    console.log('咨询服务分布图表大小调整完成');
                }, 100);
                
                console.log('咨询服务分布图表更新完成');
            }
            
            // 更新人员工时分布图表
            if (document.getElementById('staffWorkHoursChart')) {
                console.log('更新人员工时分布图表');
                const chartElement = document.getElementById('staffWorkHoursChart');
                
                // 确保图表容器有正确的尺寸
                chartElement.style.width = '100%';
                chartElement.style.height = '400px';
                
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const staffWorkHoursData = [
                    { name: '本职累计作业时长', value: currentData.staffWorkHours.primaryWork },
                    { name: '支援累计作业时长', value: currentData.staffWorkHours.supportWork },
                    { name: '培训辅导累计时长', value: currentData.staffWorkHours.training },
                    { name: '小休累计时长', value: currentData.staffWorkHours.breakTime }
                ];
                
                // 先销毁可能存在的实例
                const existingChart = echarts.getInstanceByDom(chartElement);
                if (existingChart) {
                    existingChart.dispose();
                }
                
                const staffWorkHoursChart = echarts.init(chartElement);
                staffWorkHoursChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c}%',
                        textStyle: {
                            color: '#333333'
                        }
                    },
                    legend: {
                        orient: 'horizontal',
                        bottom: 10,
                        textStyle: {
                            color: textColor,
                            fontSize: 12
                        },
                        formatter: function(name) {
                            const item = staffWorkHoursData.find(item => item.name === name);
                            return `${name} ${item.value}%`;
                        },
                        data: staffWorkHoursData.map(item => item.name)
                    },
                    series: [
                        {
                            name: '人员工时',
                            type: 'pie',
                            radius: ['40%', '70%'],
                            center: ['50%', '45%'],
                            data: staffWorkHoursData,
                            itemStyle: {
                                borderColor: backgroundColor,
                                borderWidth: 2
                            },
                            label: {
                                show: true,
                                position: 'center',
                                color: textColor,
                                formatter: '{b}\n{c}%'
                            },
                            emphasis: {
                                label: {
                                    color: textColor,
                                    fontSize: '18',
                                    fontWeight: 'bold'
                                },
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            animationType: 'scale',
                            animationEasing: 'elasticOut',
                            animationDelay: function(idx) {
                                return Math.random() * 200;
                            }
                        }
                    ]
                });
                
                // 调整图表大小以适应容器
                setTimeout(() => {
                    staffWorkHoursChart.resize();
                    console.log('人员工时分布图表大小调整完成');
                }, 100);
                
                console.log('人员工时分布图表更新完成');
            }
            
            // 更新咨询服务趋势图表
            if (document.getElementById('consultationTrendChart')) {
                console.log('更新咨询服务趋势图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const trendData = [
                    { month: '1月', value: 40548 },
                    { month: '2月', value: 28982 },
                    { month: '3月', value: 35000 },
                    { month: '4月', value: 38000 },
                    { month: '5月', value: 42000 },
                    { month: '6月', value: 45000 }
                ];
                
                const consultationTrendChart = echarts.init(document.getElementById('consultationTrendChart'));
                consultationTrendChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: trendData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '咨询服务量',
                            type: 'bar',
                            barWidth: '60%',
                            data: trendData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('咨询服务趋势图表更新完成');
            }
            
            // 更新人员绩效图表
            if (document.getElementById('staffPerformanceChart')) {
                console.log('更新人员绩效图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const performanceData = [
                    { name: '客服A', value: 98 },
                    { name: '客服B', value: 95 },
                    { name: '客服C', value: 92 },
                    { name: '客服D', value: 88 },
                    { name: '客服E', value: 90 }
                ];
                
                const staffPerformanceChart = echarts.init(document.getElementById('staffPerformanceChart'));
                staffPerformanceChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: performanceData.map(item => item.name),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            max: 100,
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '绩效评分',
                            type: 'bar',
                            barWidth: '60%',
                            data: performanceData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('人员绩效图表更新完成');
            }
            
            // 更新热点问题图表
            if (document.getElementById('hotTopicsChart')) {
                console.log('更新热点问题图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const hotTopicsData = currentData.hotTopics.map(topic => ({
                    name: topic.name,
                    value: topic.count
                }));
                
                const hotTopicsChart = echarts.init(document.getElementById('hotTopicsChart'));
                hotTopicsChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        textStyle: {
                            color: '#333333'
                        }
                    },
                    legend: {
                        orient: 'vertical',
                        left: 10,
                        textStyle: {
                            color: textColor
                        },
                        data: hotTopicsData.map(item => item.name)
                    },
                    series: [
                        {
                            name: '热点问题',
                            type: 'pie',
                            radius: '60%',
                            center: ['50%', '50%'],
                            data: hotTopicsData,
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            animationType: 'scale',
                            animationEasing: 'elasticOut',
                            animationDelay: function(idx) {
                                return Math.random() * 200;
                            }
                        }
                    ]
                });
                console.log('热点问题图表更新完成');
            }
            
            // 更新运营作业中心图表
            if (document.getElementById('operationTypeChart')) {
                console.log('更新运营作业中心图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const operationTypeData = [
                    { name: '理赔', value: 30 },
                    { name: '保全', value: 25 },
                    { name: '续期', value: 20 },
                    { name: '其他', value: 25 }
                ];
                
                const operationTypeChart = echarts.init(document.getElementById('operationTypeChart'));
                operationTypeChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        textStyle: {
                            color: '#333333'
                        }
                    },
                    legend: {
                        orient: 'vertical',
                        left: 10,
                        textStyle: {
                            color: textColor
                        },
                        data: operationTypeData.map(item => item.name)
                    },
                    series: [
                        {
                            name: '作业类型',
                            type: 'pie',
                            radius: '60%',
                            center: ['50%', '50%'],
                            data: operationTypeData,
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            animationType: 'scale',
                            animationEasing: 'elasticOut',
                            animationDelay: function(idx) {
                                return Math.random() * 200;
                            }
                        }
                    ]
                });
                console.log('运营作业中心图表更新完成');
            }
            
            // 更新回访图表
            if (document.getElementById('callbackChart')) {
                console.log('更新回访图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const callbackData = [
                    { month: '1月', value: 1200 },
                    { month: '2月', value: 1500 },
                    { month: '3月', value: 1800 },
                    { month: '4月', value: 1600 },
                    { month: '5月', value: 2000 },
                    { month: '6月', value: 2200 }
                ];
                
                const callbackChart = echarts.init(document.getElementById('callbackChart'));
                callbackChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: callbackData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '回访量',
                            type: 'bar',
                            barWidth: '60%',
                            data: callbackData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('回访图表更新完成');
            }
            
            // 更新双录图表
            if (document.getElementById('doubleRecordingChart')) {
                console.log('更新双录图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const doubleRecordingData = [
                    { month: '1月', value: 800 },
                    { month: '2月', value: 900 },
                    { month: '3月', value: 1100 },
                    { month: '4月', value: 1000 },
                    { month: '5月', value: 1200 },
                    { month: '6月', value: 1300 }
                ];
                
                const doubleRecordingChart = echarts.init(document.getElementById('doubleRecordingChart'));
                doubleRecordingChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: doubleRecordingData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '双录量',
                            type: 'bar',
                            barWidth: '60%',
                            data: doubleRecordingData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('双录图表更新完成');
            }
            
            // 更新移动柜面图表
            // 视频业务图表
            if (document.getElementById('videoBusinessChart')) {
                console.log('更新视频业务图表');
                const chartElement = document.getElementById('videoBusinessChart');
                
                // 确保图表容器有正确的尺寸
                chartElement.style.width = '100%';
                chartElement.style.height = '400px';
                
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                // 准备视频业务数据
                const videoBusinessData = [
                    { month: '1月', 客户端发起: staticData['2026-01'].mobileCounter.videoBusiness.customerInitiated, 座席端发起: staticData['2026-01'].mobileCounter.videoBusiness.agentInitiated },
                    { month: '2月', 客户端发起: staticData['2026-02'].mobileCounter.videoBusiness.customerInitiated, 座席端发起: staticData['2026-02'].mobileCounter.videoBusiness.agentInitiated }
                ];
                
                // 先销毁可能存在的实例
                const existingChart = echarts.getInstanceByDom(chartElement);
                if (existingChart) {
                    existingChart.dispose();
                }
                
                const videoBusinessChart = echarts.init(chartElement);
                videoBusinessChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    legend: {
                        bottom: 10,
                        textStyle: {
                            color: textColor,
                            fontSize: 12
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '15%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: videoBusinessData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '客户端发起',
                            type: 'bar',
                            data: videoBusinessData.map(item => item.客户端发起),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        },
                        {
                            name: '座席端发起',
                            type: 'bar',
                            data: videoBusinessData.map(item => item.座席端发起),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                
                // 调整图表大小以适应容器
                setTimeout(() => {
                    videoBusinessChart.resize();
                    console.log('视频业务图表大小调整完成');
                }, 100);
                
                console.log('视频业务图表更新完成');
            }
            
            // 审核业务图表
            if (document.getElementById('auditChart')) {
                console.log('更新审核业务图表');
                const chartElement = document.getElementById('auditChart');
                
                // 确保图表容器有正确的尺寸
                chartElement.style.width = '100%';
                chartElement.style.height = '400px';
                
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                // 准备审核业务数据
                const auditData = [
                    { month: '1月', 人工审核: staticData['2026-01'].mobileCounter.audit.manualAudit, 电子化签名审核: staticData['2026-01'].mobileCounter.audit.electronicSignatureAudit },
                    { month: '2月', 人工审核: staticData['2026-02'].mobileCounter.audit.manualAudit, 电子化签名审核: staticData['2026-02'].mobileCounter.audit.electronicSignatureAudit }
                ];
                
                // 先销毁可能存在的实例
                const existingChart = echarts.getInstanceByDom(chartElement);
                if (existingChart) {
                    existingChart.dispose();
                }
                
                const auditChart = echarts.init(chartElement);
                auditChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    legend: {
                        bottom: 10,
                        textStyle: {
                            color: textColor,
                            fontSize: 12
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '15%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: auditData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '人工审核',
                            type: 'bar',
                            data: auditData.map(item => item.人工审核),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        },
                        {
                            name: '电子化签名审核',
                            type: 'bar',
                            data: auditData.map(item => item.电子化签名审核),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                
                // 调整图表大小以适应容器
                setTimeout(() => {
                    auditChart.resize();
                    console.log('审核业务图表大小调整完成');
                }, 100);
                
                console.log('审核业务图表更新完成');
            }
            
            // 运维完成率图表
            if (document.getElementById('maintenanceChart')) {
                console.log('更新运维完成率图表');
                const chartElement = document.getElementById('maintenanceChart');
                
                // 确保图表容器有正确的尺寸
                chartElement.style.width = '100%';
                chartElement.style.height = '400px';
                
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                // 计算运维完成率
                const maintenanceRate1 = (staticData['2026-01'].mobileCounter.twoItems.completedMaintenance / staticData['2026-01'].mobileCounter.twoItems.submittedMaintenance * 100).toFixed(2);
                const maintenanceRate2 = (staticData['2026-02'].mobileCounter.twoItems.completedMaintenance / staticData['2026-02'].mobileCounter.twoItems.submittedMaintenance * 100).toFixed(2);
                const maintenanceRateYear = (staticData['2026-year'].mobileCounter.twoItems.completedMaintenance / staticData['2026-year'].mobileCounter.twoItems.submittedMaintenance * 100).toFixed(2);
                
                // 准备运维数据
                const maintenanceData = [
                    { month: '1月', 完成率: parseFloat(maintenanceRate1) },
                    { month: '2月', 完成率: parseFloat(maintenanceRate2) },
                    { month: '年度', 完成率: parseFloat(maintenanceRateYear) }
                ];
                
                // 先销毁可能存在的实例
                const existingChart = echarts.getInstanceByDom(chartElement);
                if (existingChart) {
                    existingChart.dispose();
                }
                
                const maintenanceChart = echarts.init(chartElement);
                maintenanceChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        },
                        formatter: '{b}: {c}%'
                    },
                    legend: {
                        bottom: 10,
                        textStyle: {
                            color: textColor,
                            fontSize: 12
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '15%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: maintenanceData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            max: 100,
                            axisLabel: {
                                formatter: '{value}%'
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '完成率',
                            type: 'bar',
                            data: maintenanceData.map(item => item.完成率),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0],
                                color: function(params) {
                                    return params.value >= 90 ? colors.secondary : colors.warning;
                                }
                            }
                        }
                    ]
                });
                
                // 调整图表大小以适应容器
                setTimeout(() => {
                    maintenanceChart.resize();
                    console.log('运维完成率图表大小调整完成');
                }, 100);
                
                console.log('运维完成率图表更新完成');
            }
            
            // 更新续期图表
            if (document.getElementById('renewalChart')) {
                console.log('更新续期图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const renewalData = [
                    { month: '1月', value: 1500 },
                    { month: '2月', value: 1800 },
                    { month: '3月', value: 2000 },
                    { month: '4月', value: 1900 },
                    { month: '5月', value: 2200 },
                    { month: '6月', value: 2500 }
                ];
                
                const renewalChart = echarts.init(document.getElementById('renewalChart'));
                renewalChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: renewalData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '续期量',
                            type: 'bar',
                            barWidth: '60%',
                            data: renewalData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('续期图表更新完成');
            }
            
            // 更新保全图表
            if (document.getElementById('preservationChart')) {
                console.log('更新保全图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const preservationData = [
                    { month: '1月', value: 1000 },
                    { month: '2月', value: 1200 },
                    { month: '3月', value: 1300 },
                    { month: '4月', value: 1100 },
                    { month: '5月', value: 1400 },
                    { month: '6月', value: 1500 }
                ];
                
                const preservationChart = echarts.init(document.getElementById('preservationChart'));
                preservationChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: preservationData.map(item => item.month),
                            axisTick: {
                                alignWithLabel: true
                            },
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLine: {
                                lineStyle: {
                                    color: textColor
                                }
                            },
                            splitLine: {
                                lineStyle: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                }
                            }
                        }
                    ],
                    series: [
                        {
                            name: '保全量',
                            type: 'bar',
                            barWidth: '60%',
                            data: preservationData.map(item => item.value),
                            itemStyle: {
                                borderRadius: [4, 4, 0, 0]
                            }
                        }
                    ]
                });
                console.log('保全图表更新完成');
            }
            
            // 更新咨诉图表
            if (document.getElementById('consultationComplaintChart')) {
                console.log('更新咨诉图表');
                const textColor = getCurrentTextColor();
                const backgroundColor = getCurrentBackgroundColor();
                
                const consultationComplaintData = [
                    { name: '咨询', value: 90 },
                    { name: '投诉', value: 10 }
                ];
                
                const consultationComplaintChart = echarts.init(document.getElementById('consultationComplaintChart'));
                consultationComplaintChart.setOption({
                    color: colors.chartColors,
                    textStyle: {
                        color: textColor
                    },
                    backgroundColor: backgroundColor,
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        textStyle: {
                            color: '#333333'
                        }
                    },
                    legend: {
                        orient: 'vertical',
                        left: 10,
                        textStyle: {
                            color: textColor
                        },
                        data: consultationComplaintData.map(item => item.name)
                    },
                    series: [
                        {
                            name: '咨询投诉',
                            type: 'pie',
                            radius: '60%',
                            center: ['50%', '50%'],
                            data: consultationComplaintData,
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            animationType: 'scale',
                            animationEasing: 'elasticOut',
                            animationDelay: function(idx) {
                                return Math.random() * 200;
                            }
                        }
                    ]
                });
                console.log('咨诉图表更新完成');
            }
        } catch (error) {
            console.error('更新图表失败:', error);
            // 使用降级方案
            console.log('使用降级方案显示图表');
            useFallbackCharts();
        }
    } else {
        // ECharts不可用时，使用降级方案
        console.log('ECharts不可用，使用降级方案显示图表');
        useFallbackCharts();
    }
    console.log('图表更新完成');
}

// 绑定事件监听器
function bindEventListeners() {
    // 时间范围筛选
    if (document.getElementById('timeRange')) {
        document.getElementById('timeRange').addEventListener('change', handleTimeRangeChange);
    }
    
    // 主题切换
    if (document.getElementById('themeToggle')) {
        document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    }
    
    // 日期区间应用
    if (document.getElementById('applyDateRange')) {
        document.getElementById('applyDateRange').addEventListener('click', applyDateRange);
    }
    
    // 数据管理页面事件
    if (document.getElementById('saveData')) {
        document.getElementById('saveData').addEventListener('click', saveData);
    }
}

// 处理时间范围变化
function handleTimeRangeChange() {
    const timeRangeSelect = document.getElementById('timeRange');
    if (timeRangeSelect) {
        const selectedValue = timeRangeSelect.value;
        loadData(selectedValue);
        updateMetrics();
        updateCharts();
        
        // 显示/隐藏自定义日期范围
        const dateRangeContainer = document.getElementById('dateRangeContainer');
        if (dateRangeContainer) {
            dateRangeContainer.style.display = selectedValue === 'custom' ? 'flex' : 'none';
        }
    }
}

// 应用日期范围
function applyDateRange() {
    // 这里可以添加自定义日期范围的逻辑
    console.log('应用日期范围');
}

// 切换主题
function toggleTheme() {
    const body = document.body;
    const themeButton = document.getElementById('themeToggle');
    
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        if (themeButton) {
            themeButton.textContent = '深色模式';
        }
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-mode');
        if (themeButton) {
            themeButton.textContent = '浅色模式';
        }
        localStorage.setItem('theme', 'dark');
    }
    
    // 更新图表主题
    updateCharts();
}

// 监控网络状态
function monitorNetworkStatus() {
    window.addEventListener('online', () => {
        isOnline = true;
        console.log('网络已连接');
    });
    
    window.addEventListener('offline', () => {
        isOnline = false;
        console.log('网络已断开');
    });
}

// 处理页面可见性变化
function handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
        // 页面变为可见时更新数据
        updateMetrics();
        updateCharts();
    }
}

// 获取当前文本颜色
function getCurrentTextColor() {
    return document.body.classList.contains('dark-mode') ? '#e0e0e0' : '#333333';
}

// 获取当前背景颜色
function getCurrentBackgroundColor() {
    return document.body.classList.contains('dark-mode') ? '#2d2d2d' : '#f9f9f9';
}

// 使用降级方案显示图表
function useFallbackCharts() {
    // 这里可以添加降级方案，例如使用简单的HTML/CSS图表
    console.log('使用降级方案显示图表');
}

// 计算趋势值的辅助函数
function calculateTrend(currentValue, previousValue) {
    if (previousValue === 0) {
        return currentValue > 0 ? '100.00%' : '0.00%';
    }
    const trend = ((currentValue - previousValue) / previousValue) * 100;
    return trend.toFixed(2) + '%';
}

// 更新移动柜面数据
function updateMobileCounterData() {
    // 计算视频服务总量
    const videoBusinessTotal = currentData.mobileCounter.videoBusiness.customerInitiated + currentData.mobileCounter.videoBusiness.agentInitiated;
    // 计算审核服务总量
    const auditTotal = currentData.mobileCounter.audit.manualAudit + currentData.mobileCounter.audit.electronicSignatureAudit;
    // 计算运维完成率
    const maintenanceCompletionRate = currentData.mobileCounter.twoItems.submittedMaintenance > 0 
        ? ((currentData.mobileCounter.twoItems.completedMaintenance / currentData.mobileCounter.twoItems.submittedMaintenance) * 100).toFixed(2) 
        : '0.00';
    
    // 获取上月数据用于计算趋势
    let previousData = null;
    if (currentData.timeKey === '2026-02') {
        previousData = staticData['2026-01'];
    } else if (currentData.timeKey === '2026-year') {
        // 年度数据没有上年数据，显示"--"
        previousData = null;
    }
    
    // 更新视频服务总量
    if (document.getElementById('videoBusinessTotal')) {
        document.getElementById('videoBusinessTotal').textContent = videoBusinessTotal;
    }
    
    // 更新视频业务数据
    if (document.getElementById('videoBusinessCustomer')) {
        document.getElementById('videoBusinessCustomer').textContent = currentData.mobileCounter.videoBusiness.customerInitiated;
    }
    if (document.getElementById('videoBusinessAgent')) {
        document.getElementById('videoBusinessAgent').textContent = currentData.mobileCounter.videoBusiness.agentInitiated;
    }
    
    // 更新视频业务趋势
    if (document.getElementById('videoBusinessCustomerTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.videoBusiness.customerInitiated,
            previousData.mobileCounter.videoBusiness.customerInitiated
        );
        const trendElement = document.getElementById('videoBusinessCustomerTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('videoBusinessCustomerTrend')) {
        document.getElementById('videoBusinessCustomerTrend').textContent = '--';
        document.getElementById('videoBusinessCustomerTrend').className = 'trend-value';
    }
    
    if (document.getElementById('videoBusinessAgentTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.videoBusiness.agentInitiated,
            previousData.mobileCounter.videoBusiness.agentInitiated
        );
        const trendElement = document.getElementById('videoBusinessAgentTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('videoBusinessAgentTrend')) {
        document.getElementById('videoBusinessAgentTrend').textContent = '--';
        document.getElementById('videoBusinessAgentTrend').className = 'trend-value';
    }
    
    // 更新审核服务总量
    if (document.getElementById('auditTotal')) {
        document.getElementById('auditTotal').textContent = auditTotal;
    }
    
    // 更新审核数据
    if (document.getElementById('auditManual')) {
        document.getElementById('auditManual').textContent = currentData.mobileCounter.audit.manualAudit;
    }
    if (document.getElementById('auditElectronic')) {
        document.getElementById('auditElectronic').textContent = currentData.mobileCounter.audit.electronicSignatureAudit;
    }
    
    // 更新审核业务趋势
    if (document.getElementById('auditManualTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.audit.manualAudit,
            previousData.mobileCounter.audit.manualAudit
        );
        const trendElement = document.getElementById('auditManualTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('auditManualTrend')) {
        document.getElementById('auditManualTrend').textContent = '--';
        document.getElementById('auditManualTrend').className = 'trend-value';
    }
    
    if (document.getElementById('auditElectronicTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.audit.electronicSignatureAudit,
            previousData.mobileCounter.audit.electronicSignatureAudit
        );
        const trendElement = document.getElementById('auditElectronicTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('auditElectronicTrend')) {
        document.getElementById('auditElectronicTrend').textContent = '--';
        document.getElementById('auditElectronicTrend').className = 'trend-value';
    }
    
    // 更新两个单项数据
    if (document.getElementById('twoItemsNewTickets')) {
        document.getElementById('twoItemsNewTickets').textContent = currentData.mobileCounter.twoItems.newTickets;
    }
    if (document.getElementById('twoItemsVideoCall')) {
        document.getElementById('twoItemsVideoCall').textContent = currentData.mobileCounter.twoItems.video回访;
    }
    
    // 更新单项业务趋势
    if (document.getElementById('twoItemsNewTicketsTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.twoItems.newTickets,
            previousData.mobileCounter.twoItems.newTickets
        );
        const trendElement = document.getElementById('twoItemsNewTicketsTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('twoItemsNewTicketsTrend')) {
        document.getElementById('twoItemsNewTicketsTrend').textContent = '--';
        document.getElementById('twoItemsNewTicketsTrend').className = 'trend-value';
    }
    
    if (document.getElementById('twoItemsVideoCallTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.twoItems.video回访,
            previousData.mobileCounter.twoItems.video回访
        );
        const trendElement = document.getElementById('twoItemsVideoCallTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('twoItemsVideoCallTrend')) {
        document.getElementById('twoItemsVideoCallTrend').textContent = '--';
        document.getElementById('twoItemsVideoCallTrend').className = 'trend-value';
    }
    
    // 更新运维数据
    if (document.getElementById('twoItemsSubmittedMaintenance')) {
        document.getElementById('twoItemsSubmittedMaintenance').textContent = currentData.mobileCounter.twoItems.submittedMaintenance;
    }
    if (document.getElementById('twoItemsCompletedMaintenance')) {
        document.getElementById('twoItemsCompletedMaintenance').textContent = currentData.mobileCounter.twoItems.completedMaintenance;
    }
    
    // 更新运维业务趋势
    if (document.getElementById('twoItemsSubmittedMaintenanceTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.twoItems.submittedMaintenance,
            previousData.mobileCounter.twoItems.submittedMaintenance
        );
        const trendElement = document.getElementById('twoItemsSubmittedMaintenanceTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('twoItemsSubmittedMaintenanceTrend')) {
        document.getElementById('twoItemsSubmittedMaintenanceTrend').textContent = '--';
        document.getElementById('twoItemsSubmittedMaintenanceTrend').className = 'trend-value';
    }
    
    if (document.getElementById('twoItemsCompletedMaintenanceTrend') && previousData) {
        const trend = calculateTrend(
            currentData.mobileCounter.twoItems.completedMaintenance,
            previousData.mobileCounter.twoItems.completedMaintenance
        );
        const trendElement = document.getElementById('twoItemsCompletedMaintenanceTrend');
        trendElement.textContent = trend;
        trendElement.className = `trend-value ${parseFloat(trend) >= 0 ? 'positive' : 'negative'}`;
    } else if (document.getElementById('twoItemsCompletedMaintenanceTrend')) {
        document.getElementById('twoItemsCompletedMaintenanceTrend').textContent = '--';
        document.getElementById('twoItemsCompletedMaintenanceTrend').className = 'trend-value';
    }
    
    // 更新运维完成率
    if (document.getElementById('maintenanceCompletionRate')) {
        document.getElementById('maintenanceCompletionRate').textContent = `${maintenanceCompletionRate}%`;
    }
}

// 保存数据
function saveData() {
    console.log('保存数据');
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

// 窗口大小改变时调整图表大小
window.addEventListener('resize', function() {
    if (typeof echarts !== 'undefined') {
        // 重新调整所有图表大小
        const chartElements = document.querySelectorAll('.chart');
        chartElements.forEach(element => {
            const chart = echarts.getInstanceByDom(element);
            if (chart) {
                chart.resize();
            }
        });
    }
});