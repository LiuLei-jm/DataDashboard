// 静态数据 - 从各个模块组合
// 注意：这些数据对象将作为全局变量从单独的脚本文件中加载

// 转换咨询服务数据格式
function transformConsultationData(oldData) {
    if (!oldData) return oldData;

    // 检查是否已经是新格式
    if (oldData.totalConsultation !== undefined) {
        return oldData; // 已经是新格式
    }

    // 转换为新格式
    return {
        totalConsultation: oldData.total,
        hotlineService: oldData.hotline,
        onlineService: oldData.online,
        messageService: oldData.message,
        insuranceProcessing: oldData.insuranceProcessing,
        healthService: oldData.healthService,
        calculationReview: oldData.calculationReview,
        consultationData: [
            { month: '1月', value: oldData.hotline },
            { month: '2月', value: oldData.online },
            { month: '3月', value: oldData.message }
        ]
    };
}

// 转换人员工时数据格式
function transformStaffWorkHoursData(oldData) {
    if (!oldData) return oldData;

    // 检查是否已经是新格式
    if (oldData.primaryWorkHours !== undefined) {
        return oldData; // 已经是新格式
    }

    // 转换为新格式
    return {
        primaryWorkHours: { value: oldData.primaryWork, label: '本职作业' },
        supportWorkHours: { value: oldData.supportWork, label: '支援作业' },
        trainingHours: { value: oldData.training, label: '培训辅导' },
        breakTime: { value: oldData.breakTime, label: '小休' }
    };
}

// 转换热点问题数据格式
function transformHotTopicsData(oldData) {
    if (!oldData) return oldData;

    // 检查是否已经是新格式
    if (oldData.hotTopic1 !== undefined) {
        return oldData; // 已经是新格式
    }

    // 转换为新格式（假设 oldData 是数组）
    if (Array.isArray(oldData) && oldData.length >= 3) {
        return {
            hotTopic1: { title: oldData[0].name, count: oldData[0].count, percentage: oldData[0].percentage + '%' },
            hotTopic2: { title: oldData[1].name, count: oldData[1].count, percentage: oldData[1].percentage + '%' },
            hotTopic3: { title: oldData[2].name, count: oldData[2].count, percentage: oldData[2].percentage + '%' }
        };
    }

    return oldData;
}

// 转换特殊问题数据格式
function transformSpecialIssuesData() {
    // 返回默认的特殊问题，因为 they were not part of the original static data
    return [
        "客户反映理赔流程复杂，建议简化理赔申请步骤",
        "部分客户对保险条款理解存在困难，需要加强宣传和解释",
        "热线服务高峰期等待时间较长，建议增加客服人员配置"
    ];
}

// 转换移动柜面数据格式
function transformMobileCounterData(oldData) {
    if (!oldData) return oldData;

    // 检查是否已经是新格式
    if (oldData.videoBusinessTotal !== undefined) {
        return oldData; // 已经是新格式
    }

    // 转换为新格式
    return {
        videoBusinessTotal: oldData.total,
        videoBusinessCustomer: oldData.videoBusiness.customerInitiated,
        videoBusinessAgent: oldData.videoBusiness.agentInitiated,
        videoBusinessCustomerTrend: '--',
        videoBusinessAgentTrend: '--',
        auditTotal: oldData.audit.manualAudit + oldData.audit.electronicSignatureAudit,
        auditManual: oldData.audit.manualAudit,
        auditElectronic: oldData.audit.electronicSignatureAudit,
        auditManualTrend: '--',
        auditElectronicTrend: '--',
        twoItemsNewTickets: oldData.twoItems.newTickets,
        twoItemsNewTicketsTrend: '--',
        twoItemsVideoCall: oldData.twoItems['video回访'],
        twoItemsVideoCallTrend: '--',
        twoItemsSubmittedMaintenance: oldData.twoItems.submittedMaintenance,
        twoItemsSubmittedMaintenanceTrend: '--',
        twoItemsCompletedMaintenance: oldData.twoItems.completedMaintenance,
        twoItemsCompletedMaintenanceTrend: '--',
        maintenanceCompletionRate: '100%'
    };
}

// 组合完整的静态数据（需要在数据文件加载后执行）
function initializeStaticData() {
    // 检查是否所有数据都已加载
    if (typeof window.importantMetricsData === 'undefined' ||
        typeof window.consultationData === 'undefined' ||
        typeof window.staffWorkHoursData === 'undefined' ||
        typeof window.hotTopicsData === 'undefined' ||
        typeof window.mobileCounterData === 'undefined') {
        // 如果数据未完全加载，则稍后重试
        setTimeout(initializeStaticData, 10);
        return;
    }

    const staticData = {};

    // 为每个时间周期组合数据
    const timePeriods = ['2026-01', '2026-02', '2026-year'];

    timePeriods.forEach(period => {
        staticData[period] = {
            importantMetrics: window.importantMetricsData[period],
            consultation: transformConsultationData(window.consultationData[period]),
            staffWorkHours: transformStaffWorkHoursData(window.staffWorkHoursData[period]),
            hotTopics: transformHotTopicsData(window.hotTopicsData[period]),
            mobileCounter: transformMobileCounterData(window.mobileCounterData[period]),
            specialIssues: transformSpecialIssuesData() // Don't need any parameter, just return default special issues
        };

        // 添加其他部分的默认数据结构
        // 运营作业中心数据
        staticData[period].operationTypeData = {
            chartType: 'bar',
            data: [
                { name: '类型A', value: 100 },
                { name: '类型B', value: 80 },
                { name: '类型C', value: 60 }
            ]
        };

        // 回访数据
        staticData[period].callbackData = {
            chartType: 'line',
            data: [
                { month: '1月', value: 500 },
                { month: '2月', value: 520 },
                { month: '3月', value: 480 }
            ]
        };

        // 双录数据
        staticData[period].doubleRecordingData = {
            chartType: 'pie',
            data: [
                { name: '成功', value: 95 },
                { name: '失败', value: 5 }
            ]
        };

        // 续期数据
        staticData[period].renewalData = {
            chartType: 'bar',
            data: [
                { month: '1月', value: 300 },
                { month: '2月', value: 320 },
                { month: '3月', value: 280 }
            ]
        };

        // 保全数据
        staticData[period].preservationData = {
            chartType: 'line',
            data: [
                { month: '1月', value: 150 },
                { month: '2月', value: 160 },
                { month: '3月', value: 140 }
            ]
        };

        // 咨诉数据
        staticData[period].consultationComplaintData = {
            chartType: 'bar',
            data: [
                { type: '咨询', value: 2000 },
                { type: '投诉', value: 50 }
            ]
        };
    });

    // 将组合后的数据设置到全局变量
    window.staticData = staticData;

    // 如果数据管理器可用，将静态数据导入其中
    if (typeof window.dataManager !== 'undefined' && window.dataManager) {
        const existingPeriods = window.dataManager.getTimePeriods();
        if (existingPeriods.length === 0) {
            // 如果数据管理器中没有数据，则从静态数据导入
            Object.keys(staticData).forEach(period => {
                window.dataManager.setPeriodData(period, staticData[period]);
            });
        } else {
            // 如果数据管理器中已存在数据，检查并补充缺失的字段
            Object.keys(staticData).forEach(period => {
                const existingData = window.dataManager.getDataByPeriod(period);
                if (!existingData) {
                    // 如果特定周期的数据不存在，则添加
                    window.dataManager.setPeriodData(period, staticData[period]);
                } else {
                    // 检查并合并缺失的字段
                    const mergedData = { ...staticData[period], ...existingData };
                    // 特别处理嵌套对象，确保不覆盖现有的详细数据
                    for (const key in staticData[period]) {
                        if (typeof staticData[period][key] === 'object' && staticData[period][key] !== null && !Array.isArray(staticData[period][key])) {
                            mergedData[key] = { ...staticData[period][key], ...existingData[key] };
                        }
                    }
                    window.dataManager.setPeriodData(period, mergedData);
                }
            });
        }
    }
}

// 在所有数据文件加载后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeStaticData);
} else {
    // DOM已经加载完成，直接初始化
    initializeStaticData();
}