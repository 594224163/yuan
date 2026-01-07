// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 月度访问量图表
    const visitorsCtx = document.getElementById('visitorsChart').getContext('2d');
    const visitorsChart = new Chart(visitorsCtx, {
        type: 'bar',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [{
                label: '访问量',
                data: [1200, 1900, 1500, 2000, 2500, 3000],
                backgroundColor: 'rgba(0, 121, 107, 0.6)',
                borderColor: 'rgba(0, 121, 107, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '访问量'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '月份'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '月度访问量统计'
                }
            }
        }
    });

    // 用户来源图表
    const sourcesCtx = document.getElementById('sourcesChart').getContext('2d');
    const sourcesChart = new Chart(sourcesCtx, {
        type: 'pie',
        data: {
            labels: ['搜索引擎', '社交媒体', '直接访问', '外部链接'],
            datasets: [{
                label: '用户来源',
                data: [35, 25, 20, 20],
                backgroundColor: [
                    'rgba(0, 121, 107, 0.6)',
                    'rgba(0, 150, 136, 0.6)',
                    'rgba(77, 182, 172, 0.6)',
                    'rgba(174, 213, 219, 0.6)'
                ],
                borderColor: [
                    'rgba(0, 121, 107, 1)',
                    'rgba(0, 150, 136, 1)',
                    'rgba(77, 182, 172, 1)',
                    'rgba(174, 213, 219, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: '用户来源分布'
                }
            }
        }
    });

    // 用户设备图表
    const devicesCtx = document.getElementById('devicesChart').getContext('2d');
    const devicesChart = new Chart(devicesCtx, {
        type: 'line',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [
                {
                    label: '桌面端',
                    data: [60, 55, 50, 45, 40, 35],
                    borderColor: 'rgba(0, 121, 107, 1)',
                    backgroundColor: 'rgba(0, 121, 107, 0.1)',
                    tension: 0.4
                },
                {
                    label: '移动端',
                    data: [40, 45, 50, 55, 60, 65],
                    borderColor: 'rgba(0, 150, 136, 1)',
                    backgroundColor: 'rgba(0, 150, 136, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    max: 100,
                    title: {
                        display: true,
                        text: '百分比 (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '月份'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '用户设备使用趋势'
                }
            }
        }
    });
});