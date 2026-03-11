// 数据管理模块
class DataManager {
    constructor() {
        this.dataKey = 'dashboardData';
        this.fileDataUrl = '../data/dashboardData.json'; // 文件数据源
        this.defaultData = this.getDefaultData();
        this.data = { ...this.defaultData }; // 先初始化为默认数据
        this.loadData(); // 从localStorage加载已保存的数据
    }

    // 加载数据
    loadData() {
        try {
            const savedData = localStorage.getItem(this.dataKey);
            if (savedData) {
                this.data = JSON.parse(savedData);
                // 确保数据结构完整，补充缺失的字段
                this.ensureDataStructure();
            } else {
                // 如果localStorage中没有数据，尝试从文件加载
                this.loadFileDataFromLocalStorage();
            }
        } catch (error) {
            console.error('加载数据失败:', error);
            this.data = this.defaultData;
            this.saveData();
        }
    }

    // 从文件加载数据到内存（通过异步方式）
    loadFileDataFromLocalStorage() {
        // 创建一个临时的同步方法来初始化文件数据
        // 在实际使用中，文件数据应在页面加载后异步加载
        this.data = this.defaultData;
        this.saveData();
    }

    // 异步加载文件数据
    async loadFileDataAsync() {
        try {
            // 尝试从文件加载数据
            const response = await fetch(this.fileDataUrl);
            if (response.ok) {
                const fileData = await response.json();
                // 用文件数据更新当前数据，但保留用户已修改的数据
                this.data = { ...this.data, ...fileData };
                this.ensureDataStructure(); // 确保数据结构完整
                this.saveData(); // 同步到localStorage
                return true;
            }
        } catch (error) {
            console.warn('无法从文件加载数据:', error);
            return false;
        }
        return false;
    }

    // 默认数据结构
    getDefaultData() {
        return {
            '2026-01': {
                importantMetrics: {
                    connectionRate: { value: 99.63, trend: 0.0 },
                    satisfactionRate: { value: 98.32, trend: 0.0 }
                },
                consultation: {
                    totalConsultation: 28982,
                    hotlineService: 24239,
                    onlineService: 4225,
                    messageService: 506,
                    insuranceProcessing: 290,
                    healthService: 12,
                    calculationReview: 2984,
                    consultationData: [
                        { month: '1月', value: 24239 },
                        { month: '2月', value: 25123 },
                        { month: '3月', value: 23987 }
                    ]
                },
                staffWorkHours: {
                    primaryWorkHours: { value: 50, label: '本职作业' },
                    supportWorkHours: { value: 35, label: '支援作业' },
                    trainingHours: { value: 10, label: '培训辅导' },
                    breakTime: { value: 5, label: '小休' }
                },
                hotTopics: {
                    hotTopic1: { title: '理赔流程咨询', count: 980, percentage: '14.5%' },
                    hotTopic2: { title: '保险条款解释', count: 850, percentage: '12.5%' },
                    hotTopic3: { title: '保单查询', count: 720, percentage: '10.6%' }
                },
                mobileCounter: {
                    videoBusinessTotal: 3319,
                    videoBusinessCustomer: 3285,
                    videoBusinessAgent: 34,
                    videoBusinessCustomerTrend: '--',
                    videoBusinessAgentTrend: '--',
                    auditTotal: 3739,
                    auditManual: 3457,
                    auditElectronic: 282,
                    auditManualTrend: '--',
                    auditElectronicTrend: '--',
                    twoItemsNewTickets: 236,
                    twoItemsNewTicketsTrend: '--',
                    twoItemsVideoCall: 0,
                    twoItemsVideoCallTrend: '--',
                    twoItemsSubmittedMaintenance: 18,
                    twoItemsSubmittedMaintenanceTrend: '--',
                    twoItemsCompletedMaintenance: 18,
                    twoItemsCompletedMaintenanceTrend: '--',
                    maintenanceCompletionRate: '100%'
                },
                specialIssues: [
                    "客户反映理赔流程复杂，建议简化理赔申请步骤",
                    "部分客户对保险条款理解存在困难，需要加强宣传和解释",
                    "热线服务高峰期等待时间较长，建议增加客服人员配置"
                ],
                operationTypeData: {
                    chartType: 'bar',
                    data: [
                        { name: '类型A', value: 120 },
                        { name: '类型B', value: 80 },
                        { name: '类型C', value: 60 }
                    ]
                },
                callbackData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 500 },
                        { month: '2月', value: 520 },
                        { month: '3月', value: 480 }
                    ]
                },
                doubleRecordingData: {
                    chartType: 'pie',
                    data: [
                        { name: '成功', value: 95 },
                        { name: '失败', value: 5 }
                    ]
                },
                renewalData: {
                    chartType: 'bar',
                    data: [
                        { month: '1月', value: 300 },
                        { month: '2月', value: 320 },
                        { month: '3月', value: 280 }
                    ]
                },
                preservationData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 150 },
                        { month: '2月', value: 160 },
                        { month: '3月', value: 140 }
                    ]
                },
                consultationComplaintData: {
                    chartType: 'bar',
                    data: [
                        { type: '咨询', value: 2000 },
                        { type: '投诉', value: 50 }
                    ]
                }
            },
            '2026-02': {
                importantMetrics: {
                    connectionRate: { value: 98.76, trend: -0.87 },
                    satisfactionRate: { value: 98.49, trend: 0.17 }
                },
                consultation: {
                    totalConsultation: 28982,
                    hotlineService: 24239,
                    onlineService: 4225,
                    messageService: 506,
                    insuranceProcessing: 290,
                    healthService: 12,
                    calculationReview: 2984,
                    consultationData: [
                        { month: '1月', value: 24239 },
                        { month: '2月', value: 25123 },
                        { month: '3月', value: 23987 }
                    ]
                },
                staffWorkHours: {
                    primaryWorkHours: { value: 50, label: '本职作业' },
                    supportWorkHours: { value: 35, label: '支援作业' },
                    trainingHours: { value: 10, label: '培训辅导' },
                    breakTime: { value: 5, label: '小休' }
                },
                hotTopics: {
                    hotTopic1: { title: '理赔流程咨询', count: 980, percentage: '14.5%' },
                    hotTopic2: { title: '保险条款解释', count: 850, percentage: '12.5%' },
                    hotTopic3: { title: '保单查询', count: 720, percentage: '10.6%' }
                },
                mobileCounter: {
                    videoBusinessTotal: 2986,
                    videoBusinessCustomer: 2970,
                    videoBusinessAgent: 16,
                    videoBusinessCustomerTrend: '--',
                    videoBusinessAgentTrend: '--',
                    auditTotal: 2790,
                    auditManual: 2630,
                    auditElectronic: 160,
                    auditManualTrend: '--',
                    auditElectronicTrend: '--',
                    twoItemsNewTickets: 150,
                    twoItemsNewTicketsTrend: '--',
                    twoItemsVideoCall: 0,
                    twoItemsVideoCallTrend: '--',
                    twoItemsSubmittedMaintenance: 23,
                    twoItemsSubmittedMaintenanceTrend: '--',
                    twoItemsCompletedMaintenance: 18,
                    twoItemsCompletedMaintenanceTrend: '--',
                    maintenanceCompletionRate: '100%'
                },
                specialIssues: [
                    "客户反映理赔流程复杂，建议简化理赔申请步骤",
                    "部分客户对保险条款理解存在困难，需要加强宣传和解释",
                    "热线服务高峰期等待时间较长，建议增加客服人员配置"
                ],
                operationTypeData: {
                    chartType: 'bar',
                    data: [
                        { name: '类型A', value: 110 },
                        { name: '类型B', value: 85 },
                        { name: '类型C', value: 55 }
                    ]
                },
                callbackData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 480 },
                        { month: '2月', value: 500 },
                        { month: '3月', value: 460 }
                    ]
                },
                doubleRecordingData: {
                    chartType: 'pie',
                    data: [
                        { name: '成功', value: 94 },
                        { name: '失败', value: 6 }
                    ]
                },
                renewalData: {
                    chartType: 'bar',
                    data: [
                        { month: '1月', value: 280 },
                        { month: '2月', value: 300 },
                        { month: '3月', value: 260 }
                    ]
                },
                preservationData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 140 },
                        { month: '2月', value: 150 },
                        { month: '3月', value: 130 }
                    ]
                },
                consultationComplaintData: {
                    chartType: 'bar',
                    data: [
                        { type: '咨询', value: 1900 },
                        { type: '投诉', value: 60 }
                    ]
                }
            },
            '2026-year': {
                importantMetrics: {
                    connectionRate: { value: 99.15, trend: 0.0 },
                    satisfactionRate: { value: 98.40, trend: 0.0 }
                },
                consultation: {
                    totalConsultation: 57964,
                    hotlineService: 48478,
                    onlineService: 8450,
                    messageService: 1012,
                    insuranceProcessing: 580,
                    healthService: 24,
                    calculationReview: 5968,
                    consultationData: [
                        { month: '1月', value: 24239 },
                        { month: '2月', value: 25123 },
                        { month: '3月', value: 23987 }
                    ]
                },
                staffWorkHours: {
                    primaryWorkHours: { value: 100, label: '本职作业' },
                    supportWorkHours: { value: 70, label: '支援作业' },
                    trainingHours: { value: 20, label: '培训辅导' },
                    breakTime: { value: 10, label: '小休' }
                },
                hotTopics: {
                    hotTopic1: { title: '理赔流程咨询', count: 1960, percentage: '14.5%' },
                    hotTopic2: { title: '保险条款解释', count: 1700, percentage: '12.5%' },
                    hotTopic3: { title: '保单查询', count: 1440, percentage: '10.6%' }
                },
                mobileCounter: {
                    videoBusinessTotal: 6305,
                    videoBusinessCustomer: 6255,
                    videoBusinessAgent: 50,
                    videoBusinessCustomerTrend: '--',
                    videoBusinessAgentTrend: '--',
                    auditTotal: 6529,
                    auditManual: 6087,
                    auditElectronic: 442,
                    auditManualTrend: '--',
                    auditElectronicTrend: '--',
                    twoItemsNewTickets: 386,
                    twoItemsNewTicketsTrend: '--',
                    twoItemsVideoCall: 0,
                    twoItemsVideoCallTrend: '--',
                    twoItemsSubmittedMaintenance: 41,
                    twoItemsSubmittedMaintenanceTrend: '--',
                    twoItemsCompletedMaintenance: 36,
                    twoItemsCompletedMaintenanceTrend: '--',
                    maintenanceCompletionRate: '100%'
                },
                specialIssues: [
                    "客户反映理赔流程复杂，建议简化理赔申请步骤",
                    "部分客户对保险条款理解存在困难，需要加强宣传和解释",
                    "热线服务高峰期等待时间较长，建议增加客服人员配置"
                ],
                operationTypeData: {
                    chartType: 'bar',
                    data: [
                        { name: '类型A', value: 230 },
                        { name: '类型B', value: 165 },
                        { name: '类型C', value: 115 }
                    ]
                },
                callbackData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 980 },
                        { month: '2月', value: 1020 },
                        { month: '3月', value: 940 }
                    ]
                },
                doubleRecordingData: {
                    chartType: 'pie',
                    data: [
                        { name: '成功', value: 189 },
                        { name: '失败', value: 11 }
                    ]
                },
                renewalData: {
                    chartType: 'bar',
                    data: [
                        { month: '1月', value: 580 },
                        { month: '2月', value: 620 },
                        { month: '3月', value: 540 }
                    ]
                },
                preservationData: {
                    chartType: 'line',
                    data: [
                        { month: '1月', value: 290 },
                        { month: '2月', value: 310 },
                        { month: '3月', value: 270 }
                    ]
                },
                consultationComplaintData: {
                    chartType: 'bar',
                    data: [
                        { type: '咨询', value: 3900 },
                        { type: '投诉', value: 110 }
                    ]
                }
            }
        };
    }

    // 从 localStorage 加载数据
    loadData() {
        try {
            const savedData = localStorage.getItem(this.dataKey);
            if (savedData) {
                this.data = JSON.parse(savedData);
                // 确保数据结构完整，补充缺失的字段
                this.ensureDataStructure();
            } else {
                this.data = this.defaultData;
                this.saveData();
            }
        } catch (error) {
            console.error('加载数据失败:', error);
            this.data = this.defaultData;
            this.saveData();
        }
    }

    // 确保数据结构完整，补充缺失的字段
    ensureDataStructure() {
        const currentTimePeriods = Object.keys(this.data);
        const defaultTimePeriods = Object.keys(this.defaultData);

        // 为每个时间周期补充缺失的字段
        for (const period of currentTimePeriods) {
            const periodData = this.data[period];
            const defaultPeriodData = this.defaultData[defaultTimePeriods[0]] || this.getDefaultData()['2026-01']; // 使用第一个默认周期的数据结构

            // 补充顶层字段
            for (const key in defaultPeriodData) {
                if (!(key in periodData)) {
                    periodData[key] = JSON.parse(JSON.stringify(defaultPeriodData[key]));
                }
            }
        }

        // 如果整个数据结构为空或不完整，添加默认的时间周期
        if (Object.keys(this.data).length === 0) {
            this.data = JSON.parse(JSON.stringify(this.defaultData));
        }
    }

    // 保存数据到 localStorage
    saveData() {
        try {
            localStorage.setItem(this.dataKey, JSON.stringify(this.data));
            return true;
        } catch (error) {
            console.error('保存数据失败:', error);
            return false;
        }
    }

    // 获取所有数据
    getAllData() {
        return { ...this.data };
    }

    // 获取特定时间范围的数据
    getDataByPeriod(period) {
        // 确保获取最新数据，先从localStorage同步
        this.syncWithLocalStorage();
        return this.data[period] || null;
    }

    // 获取特定时间范围的数据 - 兼容数据管理页面的方法名
    getPeriodData(period) {
        // 确保获取最新数据，先从localStorage同步
        this.syncWithLocalStorage();
        return this.data[period] || null;
    }

    // 从localStorage同步最新数据
    syncWithLocalStorage() {
        try {
            const savedData = localStorage.getItem(this.dataKey);
            if (savedData) {
                const localStorageData = JSON.parse(savedData);
                // 更新内存中的数据
                this.data = { ...this.data, ...localStorageData };
            }
        } catch (error) {
            console.error('同步localStorage数据失败:', error);
        }
    }

    // 获取所有时间范围
    getTimePeriods() {
        return Object.keys(this.data).sort();
    }

    // 添加或更新特定时间范围的数据
    setPeriodData(period, data) {
        this.data[period] = data;
        return this.saveData();
    }

    // 删除特定时间范围的数据
    deletePeriodData(period) {
        if (this.data[period]) {
            delete this.data[period];
            return this.saveData();
        }
        return false;
    }

    // 添加新的时间范围
    addTimePeriod(period, data) {
        if (!this.data[period]) {
            this.data[period] = data;
            return this.saveData();
        }
        return false;
    }

    // 更新特定指标数据
    updateMetric(period, section, metric, value) {
        if (this.data[period] && this.data[period][section] && this.data[period][section][metric]) {
            this.data[period][section][metric] = value;
            return this.saveData();
        }
        return false;
    }

    // 导出数据
    exportData() {
        return JSON.stringify(this.data, null, 2);
    }

    // 导入数据
    importData(jsonData) {
        try {
            const parsedData = JSON.parse(jsonData);
            this.data = parsedData;
            return this.saveData();
        } catch (error) {
            console.error('导入数据失败:', error);
            return false;
        }
    }

    // 下载数据文件
    downloadDataFile() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

        const exportFileDefaultName = 'dashboardData.json';

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }
}

// 创建全局数据管理实例 (仅在不存在时)
if (typeof dataManager === 'undefined') {
    window.dataManager = new DataManager();
}

// 导出数据管理器，如果支持模块化
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DataManager, dataManager };
}