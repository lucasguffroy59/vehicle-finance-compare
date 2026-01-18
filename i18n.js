// ========== Internationalization (i18n) System ==========

const translations = {
    en: {
        name: 'English',
        flag: '🇬🇧',
        pageTitle: 'Vehicle Payment Comparison - Compare Auto Financing Options',
        metaDescription: 'Compare vehicle financing options: cash purchase, bank loans, operating lease, and lease-to-own. Calculate total costs and find the best deal for your car purchase.',
        introText: 'Compare vehicle financing options and discover which payment method saves you the most money. Our calculator helps you analyze cash purchases, bank loans, operating leases (LLD), and lease-to-own (LOA) agreements with detailed cost breakdowns over multiple ownership scenarios.',
        header: {
            title: 'Vehicle Payment Comparison',
            subtitle: 'Compare different payment options to find the best deal'
        },
        paymentTypes: {
            label: 'Payment Type',
            select: 'Select a payment type',
            cash: 'Cash Purchase',
            loan: 'Bank Loan',
            lld: 'Operating Lease',
            loa: 'Finance Lease'
        },
        options: {
            optionA: 'Option A',
            optionB: 'Option B'
        },
        fields: {
            condition: 'Vehicle Condition',
            new: 'New',
            used: 'Used',
            currentMileage: 'Current Mileage (km)',
            vehiclePrice: 'Vehicle Price',
            downPayment: 'Down Payment',
            interestRate: 'Interest Rate (%)',
            loanDuration: 'Loan Duration (months)',
            monthlyPayment: 'Monthly Payment',
            leaseDuration: 'Lease Duration (months)',
            buyoutPrice: 'Final Buyout Price',
            mileageLimit: 'Annual Mileage Limit (km)',
            initialPayment: 'Initial Payment',
            actualMileage: 'Actual Annual Mileage (km)',
            insurance: 'Annual Insurance',
            maintenance: 'Annual Maintenance',
            loanFees: 'Loan Fees',
            registrationFees: 'Registration Fees',
            returnFees: 'End of Lease Return Fees',
            maintenanceIncluded: 'Maintenance included in monthly payment',
            advancedOptions: 'Advanced Options'
        },
        descriptions: {
            lld: 'You pay monthly and renew contracts as needed - no ownership',
            loa: 'At the end of the lease, you can buy the vehicle at the buyout price or return it'
        },
        compare: {
            button: 'Compare Options',
            results: 'Comparison Results',
            scenariosSubtitle: 'Compare the total cost based on how long you plan to keep the vehicle before selling it',
            keep3Years: 'Keep 3 Years',
            keep5Years: 'Keep 5 Years',
            keep7Years: 'Keep 7 Years',
            ownershipDuration: 'Ownership duration before resale',
            totalCost: 'Total Cost',
            winner: 'Best Option',
            showCharts: 'Show Charts',
            hideCharts: 'Hide Charts',
            detailedBreakdown: 'Detailed Breakdown'
        },
        breakdown: {
            monthlyPayments: 'Monthly Payments',
            insurance: 'Insurance',
            maintenance: 'Maintenance',
            mileagePenalty: 'Mileage Penalty',
            returnFees: 'Return Fees',
            buyout: 'Buyout',
            downPayment: 'Down Payment',
            loanFees: 'Loan Fees',
            registrationFees: 'Registration Fees',
            resaleValue: 'Resale Value',
            totalPaid: 'Total Paid',
            residualValue: 'Residual Value',
            netCost: 'Net Cost',
            vehicleValue: 'Vehicle Value',
            costBreakdownByScenario: 'Cost Breakdown by Scenario',
            category: 'Category',
            years: 'Years',
            bestChoice: 'Best Choice',
            bothEquivalent: 'Both options equivalent',
            save: 'Save',
            details: 'Details',
            totalCostNote: 'Total Cost = Total Paid - Vehicle Value at resale',
            netCostByDuration: 'Net Cost by Duration'
        },
        footer: 'All calculations are estimates. Consult a financial advisor for personalized advice.'
    },
    
    es: {
        name: 'Español',
        flag: '🇪🇸',
        pageTitle: 'Comparación de Financiamiento de Vehículos - Opciones de Financiación de Coches',
        metaDescription: 'Compare opciones de financiamiento de vehículos: compra al contado, préstamos bancarios, renting y leasing. Calcule costos totales y encuentre la mejor oferta para su coche.',
        introText: 'Compare opciones de financiamiento de vehículos y descubra qué método de pago le ahorra más dinero. Nuestra calculadora le ayuda a analizar compras al contado, préstamos bancarios, renting (LLD) y leasing (LOA) con desgloses detallados de costos en múltiples escenarios de propiedad.',
        header: {
            title: 'Comparación de Opciones de Pago de Vehículos',
            subtitle: 'Compare diferentes opciones de pago para encontrar la mejor oferta'
        },
        paymentTypes: {
            label: 'Tipo de Pago',
            select: 'Seleccione un tipo de pago',
            cash: 'Compra al Contado',
            loan: 'Préstamo Bancario',
            lld: 'Renting',
            loa: 'Leasing'
        },
        options: {
            optionA: 'Opción A',
            optionB: 'Opción B'
        },
        fields: {
            condition: 'Condición del Vehículo',
            new: 'Nuevo',
            used: 'Usado',
            currentMileage: 'Kilometraje Actual (km)',
            vehiclePrice: 'Precio del Vehículo',
            downPayment: 'Pago Inicial',
            interestRate: 'Tasa de Interés (%)',
            loanDuration: 'Duración del Préstamo (meses)',
            monthlyPayment: 'Pago Mensual',
            leaseDuration: 'Duración del Leasing (meses)',
            buyoutPrice: 'Precio de Compra Final',
            mileageLimit: 'Límite de Kilometraje Anual (km)',
            initialPayment: 'Pago Inicial',
            actualMileage: 'Kilometraje Anual Real (km)',
            insurance: 'Seguro Anual',
            maintenance: 'Mantenimiento Anual',
            loanFees: 'Comisiones del Préstamo',
            registrationFees: 'Tasas de Matriculación',
            returnFees: 'Tasas de Devolución',
            maintenanceIncluded: 'Mantenimiento incluido en el pago mensual',
            advancedOptions: 'Opciones Avanzadas'
        },
        descriptions: {
            lld: 'Pagas mensualmente y renuevas contratos según sea necesario - sin propiedad',
            loa: 'Al final del leasing, puedes comprar el vehículo al precio de compra o devolverlo'
        },
        compare: {
            button: 'Comparar Opciones',
            results: 'Resultados de Comparación',
            scenariosSubtitle: 'Compare el costo total según el tiempo que planea mantener el vehículo antes de venderlo',
            keep3Years: 'Mantener 3 Años',
            keep5Years: 'Mantener 5 Años',
            keep7Years: 'Mantener 7 Años',
            ownershipDuration: 'Duración de propiedad antes de reventa',
            totalCost: 'Costo Total',
            winner: 'Mejor Opción',
            showCharts: 'Mostrar Gráficos',
            hideCharts: 'Ocultar Gráficos',
            detailedBreakdown: 'Desglose Detallado'
        },
        breakdown: {
            monthlyPayments: 'Pagos Mensuales',
            insurance: 'Seguro',
            maintenance: 'Mantenimiento',
            mileagePenalty: 'Penalización por Kilometraje',
            returnFees: 'Tasas de Devolución',
            buyout: 'Compra',
            downPayment: 'Pago Inicial',
            loanFees: 'Comisiones del Préstamo',
            registrationFees: 'Tasas de Matriculación',
            resaleValue: 'Valor de Reventa',
            totalPaid: 'Total Pagado',
            residualValue: 'Valor Residual',
            netCost: 'Costo Neto',
            vehicleValue: 'Valor del Vehículo',
            costBreakdownByScenario: 'Desglose de Costos por Escenario',
            category: 'Categoría',
            years: 'Años',
            bestChoice: 'Mejor Opción',
            bothEquivalent: 'Ambas opciones equivalentes',
            save: 'Ahorrar',
            details: 'Detalles',
            totalCostNote: 'Costo Total = Total Pagado - Valor del Vehículo en reventa',
            netCostByDuration: 'Costo Neto por Duración'
        },
        footer: 'Todos los cálculos son estimaciones. Consulte a un asesor financiero para obtener asesoramiento personalizado.'
    },
    
    fr: {
        name: 'Français',
        flag: '🇫🇷',
        pageTitle: 'Comparateur de Financement Automobile - Comparer Options de Financement Auto',
        metaDescription: 'Comparez les options de financement automobile : achat comptant, crédit auto, LLD et LOA. Calculez les coûts totaux et trouvez la meilleure offre pour votre voiture.',
        introText: 'Comparez les options de financement automobile et découvrez quelle méthode de paiement vous fait économiser le plus d\'argent. Notre calculateur vous aide à analyser les achats comptant, les crédits bancaires, la location longue durée (LLD) et la location avec option d\'achat (LOA) avec des détails de coûts sur plusieurs scénarios de possession.',
        header: {
            title: 'Comparateur de Financement Automobile',
            subtitle: 'Comparez les différentes options de paiement pour trouver la meilleure offre'
        },
        paymentTypes: {
            label: 'Type de Financement',
            select: 'Sélectionnez un type de financement',
            cash: 'Achat Comptant',
            loan: 'Crédit Auto',
            lld: 'Location Longue Durée (LLD)',
            loa: 'Location avec Option d\'Achat (LOA)'
        },
        options: {
            optionA: 'Option A',
            optionB: 'Option B'
        },
        fields: {
            condition: 'État du Véhicule',
            new: 'Neuf',
            used: 'Occasion',
            currentMileage: 'Kilométrage Actuel (km)',
            vehiclePrice: 'Prix du Véhicule',
            downPayment: 'Apport Initial',
            interestRate: 'Taux d\'Intérêt (%)',
            loanDuration: 'Durée du Crédit (mois)',
            monthlyPayment: 'Mensualité',
            leaseDuration: 'Durée de la LOA (mois)',
            buyoutPrice: 'Prix de Rachat Final',
            mileageLimit: 'Kilométrage Annuel Limite (km)',
            initialPayment: 'Premier Loyer',
            actualMileage: 'Kilométrage Annuel Réel (km)',
            insurance: 'Assurance Annuelle',
            maintenance: 'Entretien Annuel',
            loanFees: 'Frais de Dossier',
            registrationFees: 'Frais d\'Immatriculation',
            returnFees: 'Frais de Restitution',
            maintenanceIncluded: 'Entretien inclus dans la mensualité',
            advancedOptions: 'Options Avancées'
        },
        descriptions: {
            lld: 'Vous payez mensuellement et renouvelez les contrats selon vos besoins - sans être propriétaire',
            loa: 'À la fin de la LOA, vous pouvez acheter le véhicule au prix de rachat ou le restituer'
        },
        compare: {
            button: 'Comparer les Options',
            results: 'Résultats de Comparaison',
            scenariosSubtitle: 'Comparez le coût total en fonction de la durée de conservation du véhicule avant revente',
            keep3Years: 'Garder 3 Ans',
            keep5Years: 'Garder 5 Ans',
            keep7Years: 'Garder 7 Ans',
            ownershipDuration: 'Durée de détention avant revente',
            totalCost: 'Coût Total',
            winner: 'Meilleure Option',
            showCharts: 'Afficher les Graphiques',
            hideCharts: 'Masquer les Graphiques',
            detailedBreakdown: 'Détail Complet'
        },
        breakdown: {
            monthlyPayments: 'Mensualités',
            insurance: 'Assurance',
            maintenance: 'Entretien',
            mileagePenalty: 'Pénalité Kilométrique',
            returnFees: 'Frais de Restitution',
            buyout: 'Rachat',
            downPayment: 'Apport Initial',
            loanFees: 'Frais de Dossier',
            registrationFees: 'Frais d\'Immatriculation',
            resaleValue: 'Valeur de Revente',
            totalPaid: 'Total Payé',
            residualValue: 'Valeur Résiduelle',
            netCost: 'Coût Net',
            vehicleValue: 'Valeur du Véhicule',
            costBreakdownByScenario: 'Détail des Coûts par Scénario',
            category: 'Catégorie',
            years: 'Ans',
            bestChoice: 'Meilleure Option',
            bothEquivalent: 'Options équivalentes',
            save: 'Économiser',
            details: 'Détails',
            totalCostNote: 'Coût Total = Total Payé - Valeur du Véhicule à la revente',
            netCostByDuration: 'Coût Net par Durée'
        },
        footer: 'Tous les calculs sont des estimations. Consultez un conseiller financier pour des conseils personnalisés.'
    },
    
    zh: {
        name: '中文',
        flag: '🇨🇳',
        pageTitle: '车辆付款方式比较 - 比较汽车融资选项',
        metaDescription: '比较车辆融资选项：全款购买、银行贷款、经营租赁和融资租赁。计算总成本，找到最优惠的方案。',
        introText: '比较车辆融资选项，发现哪种付款方式最省钱。我们的计算器帮助您分析全款购买、银行贷款、经营租赁和融资租赁，并提供多种持有场景的详细成本分析。',
        header: {
            title: '车辆付款方式比较',
            subtitle: '比较不同的付款方式，找到最优惠的方案'
        },
        paymentTypes: {
            label: '付款方式',
            select: '选择付款方式',
            cash: '全款购买',
            loan: '银行贷款',
            lld: '经营租赁',
            loa: '融资租赁'
        },
        options: {
            optionA: '选项 A',
            optionB: '选项 B'
        },
        fields: {
            condition: '车辆状况',
            new: '新车',
            used: '二手车',
            currentMileage: '当前里程（公里）',
            vehiclePrice: '车辆价格',
            downPayment: '首付款',
            interestRate: '利率 (%)',
            loanDuration: '贷款期限（月）',
            monthlyPayment: '月供',
            leaseDuration: '租赁期限（月）',
            buyoutPrice: '最终购买价格',
            mileageLimit: '年度里程限制（公里）',
            initialPayment: '首次付款',
            actualMileage: '实际年度里程（公里）',
            insurance: '年度保险',
            maintenance: '年度维护',
            loanFees: '贷款手续费',
            registrationFees: '注册费',
            returnFees: '退车费用',
            maintenanceIncluded: '维护费包含在月供中',
            advancedOptions: '高级选项'
        },
        descriptions: {
            lld: '您按月支付并根据需要续租 - 无所有权',
            loa: '租赁结束时，您可以按购买价格购买车辆或退还'
        },
        compare: {
            button: '比较选项',
            results: '比较结果',
            scenariosSubtitle: '根据您计划保留车辆多长时间再出售来比较总成本',
            keep3Years: '保留 3 年',
            keep5Years: '保留 5 年',
            keep7Years: '保留 7 年',
            ownershipDuration: '转售前的所有权期限',
            totalCost: '总成本',
            winner: '最佳选项',
            showCharts: '显示图表',
            hideCharts: '隐藏图表',
            detailedBreakdown: '详细明细'
        },
        breakdown: {
            monthlyPayments: '月供',
            insurance: '保险',
            maintenance: '维护',
            mileagePenalty: '超里程费用',
            returnFees: '退车费用',
            buyout: '购买',
            downPayment: '首付款',
            loanFees: '贷款手续费',
            registrationFees: '注册费',
            resaleValue: '转售价值',
            totalPaid: '总支付',
            residualValue: '残值',
            netCost: '净成本',
            vehicleValue: '车辆价值',
            costBreakdownByScenario: '按场景划分的成本明细',
            category: '类别',
            years: '年',
            bestChoice: '最佳选择',
            bothEquivalent: '两个选项相同',
            save: '节省',
            details: '详情',
            totalCostNote: '总成本 = 总支付 - 转售时的车辆价值',
            netCostByDuration: '按期限划分的净成本'
        },
        footer: '所有计算均为估计值。请咨询财务顾问以获得个性化建议。'
    },
    
    hi: {
        name: 'हिन्दी',
        flag: '🇮🇳',
        pageTitle: 'वाहन भुगतान तुलना',
        header: {
            title: 'वाहन भुगतान तुलना',
            subtitle: 'सर्वोत्तम सौदा खोजने के लिए विभिन्न भुगतान विकल्पों की तुलना करें'
        },
        paymentTypes: {
            label: 'भुगतान प्रकार',
            select: 'भुगतान प्रकार चुनें',
            cash: 'नकद खरीद',
            loan: 'बैंक ऋण',
            lld: 'ऑपरेटिंग लीज',
            loa: 'वित्त लीज'
        },
        options: {
            optionA: 'विकल्प A',
            optionB: 'विकल्प B'
        },
        fields: {
            condition: 'वाहन की स्थिति',
            new: 'नया',
            used: 'पुराना',
            currentMileage: 'वर्तमान माइलेज (किमी)',
            vehiclePrice: 'वाहन की कीमत',
            downPayment: 'डाउन पेमेंट',
            interestRate: 'ब्याज दर (%)',
            loanDuration: 'ऋण अवधि (महीने)',
            monthlyPayment: 'मासिक भुगतान',
            leaseDuration: 'लीज अवधि (महीने)',
            buyoutPrice: 'अंतिम खरीद मूल्य',
            mileageLimit: 'वार्षिक माइलेज सीमा (किमी)',
            initialPayment: 'प्रारंभिक भुगतान',
            actualMileage: 'वास्तविक वार्षिक माइलेज (किमी)',
            insurance: 'वार्षिक बीमा',
            maintenance: 'वार्षिक रखरखाव',
            loanFees: 'ऋण शुल्क',
            registrationFees: 'पंजीकरण शुल्क',
            returnFees: 'वापसी शुल्क',
            maintenanceIncluded: 'मासिक भुगतान में रखरखाव शामिल है',
            advancedOptions: 'उन्नत विकल्प'
        },
        descriptions: {
            lld: 'आप मासिक भुगतान करते हैं और आवश्यकतानुसार अनुबंध नवीनीकृत करते हैं - कोई स्वामित्व नहीं',
            loa: 'लीज के अंत में, आप वाहन को खरीद मूल्य पर खरीद सकते हैं या वापस कर सकते हैं'
        },
        compare: {
            button: 'विकल्पों की तुलना करें',
            results: 'तुलना परिणाम',
            scenariosSubtitle: 'वाहन को बेचने से पहले आप कितने समय तक रखने की योजना बना रहे हैं, के आधार पर कुल लागत की तुलना करें',
            keep3Years: '3 साल रखें',
            keep5Years: '5 साल रखें',
            keep7Years: '7 साल रखें',
            ownershipDuration: 'पुनर्विक्रय से पहले स्वामित्व अवधि',
            totalCost: 'कुल लागत',
            winner: 'सर्वश्रेष्ठ विकल्प',
            showCharts: 'चार्ट दिखाएं',
            hideCharts: 'चार्ट छुपाएं',
            detailedBreakdown: 'विस्तृत विवरण'
        },
        breakdown: {
            monthlyPayments: 'मासिक भुगतान',
            insurance: 'बीमा',
            maintenance: 'रखरखाव',
            mileagePenalty: 'माइलेज जुर्माना',
            returnFees: 'वापसी शुल्क',
            buyout: 'खरीद',
            downPayment: 'डाउन पेमेंट',
            loanFees: 'ऋण शुल्क',
            registrationFees: 'पंजीकरण शुल्क',
            resaleValue: 'पुनर्विक्रय मूल्य',
            totalPaid: 'कुल भुगतान',
            residualValue: 'अवशिष्ट मूल्य',
            netCost: 'शुद्ध लागत',
            vehicleValue: 'वाहन मूल्य',
            costBreakdownByScenario: 'परिदृश्य के अनुसार लागत विवरण',
            category: 'श्रेणी',
            years: 'वर्ष',
            bestChoice: 'सर्वश्रेष्ठ विकल्प',
            bothEquivalent: 'दोनों विकल्प समकक्ष',
            save: 'बचत',
            details: 'विवरण',
            totalCostNote: 'कुल लागत = कुल भुगतान - पुनर्विक्रय पर वाहन मूल्य',
            netCostByDuration: 'अवधि के अनुसार शुद्ध लागत'
        },
        footer: 'सभी गणनाएं अनुमान हैं। व्यक्तिगत सलाह के लिए एक वित्तीय सलाहकार से परामर्श करें।'
    },
    
    ar: {
        name: 'العربية',
        flag: '🇸🇦',
        pageTitle: 'مقارنة خيارات دفع المركبات',
        header: {
            title: 'مقارنة خيارات دفع المركبات',
            subtitle: 'قارن بين خيارات الدفع المختلفة للعثور على أفضل صفقة'
        },
        paymentTypes: {
            label: 'نوع الدفع',
            select: 'اختر نوع الدفع',
            cash: 'الشراء النقدي',
            loan: 'قرض بنكي',
            lld: 'إيجار تشغيلي',
            loa: 'إيجار تمويلي'
        },
        options: {
            optionA: 'الخيار أ',
            optionB: 'الخيار ب'
        },
        fields: {
            condition: 'حالة المركبة',
            new: 'جديد',
            used: 'مستعمل',
            currentMileage: 'المسافة المقطوعة الحالية (كم)',
            vehiclePrice: 'سعر المركبة',
            downPayment: 'الدفعة الأولى',
            interestRate: 'معدل الفائدة (%)',
            loanDuration: 'مدة القرض (أشهر)',
            monthlyPayment: 'الدفعة الشهرية',
            leaseDuration: 'مدة الإيجار (أشهر)',
            buyoutPrice: 'سعر الشراء النهائي',
            mileageLimit: 'حد المسافة السنوية (كم)',
            initialPayment: 'الدفعة الأولية',
            actualMileage: 'المسافة السنوية الفعلية (كم)',
            insurance: 'التأمين السنوي',
            maintenance: 'الصيانة السنوية',
            loanFees: 'رسوم القرض',
            registrationFees: 'رسوم التسجيل',
            returnFees: 'رسوم الإرجاع',
            maintenanceIncluded: 'الصيانة مشمولة في الدفعة الشهرية',
            advancedOptions: 'خيارات متقدمة'
        },
        descriptions: {
            lld: 'تدفع شهرياً وتجدد العقود حسب الحاجة - بدون ملكية',
            loa: 'في نهاية الإيجار، يمكنك شراء المركبة بسعر الشراء أو إرجاعها'
        },
        compare: {
            button: 'قارن الخيارات',
            results: 'نتائج المقارنة',
            scenariosSubtitle: 'قارن التكلفة الإجمالية بناءً على المدة التي تخطط للاحتفاظ بالمركبة قبل بيعها',
            keep3Years: 'الاحتفاظ لمدة 3 سنوات',
            keep5Years: 'الاحتفاظ لمدة 5 سنوات',
            keep7Years: 'الاحتفاظ لمدة 7 سنوات',
            ownershipDuration: 'مدة الملكية قبل إعادة البيع',
            totalCost: 'التكلفة الإجمالية',
            winner: 'الخيار الأفضل',
            showCharts: 'عرض الرسوم البيانية',
            hideCharts: 'إخفاء الرسوم البيانية',
            detailedBreakdown: 'التفاصيل الكاملة'
        },
        breakdown: {
            monthlyPayments: 'الدفعات الشهرية',
            insurance: 'التأمين',
            maintenance: 'الصيانة',
            mileagePenalty: 'غرامة المسافة',
            returnFees: 'رسوم الإرجاع',
            buyout: 'الشراء',
            downPayment: 'الدفعة الأولى',
            loanFees: 'رسوم القرض',
            registrationFees: 'رسوم التسجيل',
            resaleValue: 'قيمة إعادة البيع',
            totalPaid: 'إجمالي المدفوع',
            residualValue: 'القيمة المتبقية',
            netCost: 'التكلفة الصافية',
            vehicleValue: 'قيمة المركبة',
            costBreakdownByScenario: 'تفصيل التكلفة حسب السيناريو',
            category: 'الفئة',
            years: 'سنوات',
            bestChoice: 'الخيار الأفضل',
            bothEquivalent: 'كلا الخيارين متكافئان',
            save: 'وفر',
            details: 'التفاصيل',
            totalCostNote: 'التكلفة الإجمالية = إجمالي المدفوع - قيمة المركبة عند إعادة البيع',
            netCostByDuration: 'التكلفة الصافية حسب المدة'
        },
        footer: 'جميع الحسابات تقديرية. استشر مستشاراً مالياً للحصول على نصيحة شخصية.'
    },
    
    bn: {
        name: 'বাংলা',
        flag: '🇧🇩',
        pageTitle: 'গাড়ি পেমেন্ট তুলনা',
        header: {
            title: 'গাড়ি পেমেন্ট তুলনা',
            subtitle: 'সেরা ডিল খুঁজতে বিভিন্ন পেমেন্ট অপশন তুলনা করুন'
        },
        paymentTypes: {
            label: 'পেমেন্ট ধরন',
            select: 'পেমেন্ট ধরন নির্বাচন করুন',
            cash: 'নগদ ক্রয়',
            loan: 'ব্যাংক ঋণ',
            lld: 'অপারেটিং লিজ',
            loa: 'ফিন্যান্স লিজ'
        },
        options: {
            optionA: 'অপশন A',
            optionB: 'অপশন B'
        },
        fields: {
            condition: 'গাড়ির অবস্থা',
            new: 'নতুন',
            used: 'ব্যবহৃত',
            currentMileage: 'বর্তমান মাইলেজ (কিমি)',
            vehiclePrice: 'গাড়ির দাম',
            downPayment: 'ডাউন পেমেন্ট',
            interestRate: 'সুদের হার (%)',
            loanDuration: 'ঋণের সময়কাল (মাস)',
            monthlyPayment: 'মাসিক পেমেন্ট',
            leaseDuration: 'লিজের সময়কাল (মাস)',
            buyoutPrice: 'চূড়ান্ত ক্রয় মূল্য',
            mileageLimit: 'বার্ষিক মাইলেজ সীমা (কিমি)',
            initialPayment: 'প্রাথমিক পেমেন্ট',
            actualMileage: 'প্রকৃত বার্ষিক মাইলেজ (কিমি)',
            insurance: 'বার্ষিক বীমা',
            maintenance: 'বার্ষিক রক্ষণাবেক্ষণ',
            loanFees: 'ঋণ ফি',
            registrationFees: 'নিবন্ধন ফি',
            returnFees: 'ফেরত ফি',
            maintenanceIncluded: 'মাসিক পেমেন্টে রক্ষণাবেক্ষণ অন্তর্ভুক্ত',
            advancedOptions: 'উন্নত অপশন'
        },
        descriptions: {
            lld: 'আপনি মাসিক পেমেন্ট করেন এবং প্রয়োজন অনুযায়ী চুক্তি পুনর্নবীকরণ করেন - কোন মালিকানা নেই',
            loa: 'লিজের শেষে, আপনি ক্রয় মূল্যে গাড়িটি কিনতে পারেন বা ফেরত দিতে পারেন'
        },
        compare: {
            button: 'অপশন তুলনা করুন',
            results: 'তুলনা ফলাফল',
            scenariosSubtitle: 'গাড়ি বিক্রয়ের আগে আপনি কতদিন রাখার পরিকল্পনা করছেন তার উপর ভিত্তি করে মোট খরচ তুলনা করুন',
            keep3Years: '৩ বছর রাখুন',
            keep5Years: '৫ বছর রাখুন',
            keep7Years: '৭ বছর রাখুন',
            ownershipDuration: 'পুনর্বিক্রয়ের আগে মালিকানার সময়কাল',
            totalCost: 'মোট খরচ',
            winner: 'সেরা অপশন',
            showCharts: 'চার্ট দেখান',
            hideCharts: 'চার্ট লুকান',
            detailedBreakdown: 'বিস্তারিত বিবরণ'
        },
        breakdown: {
            monthlyPayments: 'মাসিক পেমেন্ট',
            insurance: 'বীমা',
            maintenance: 'রক্ষণাবেক্ষণ',
            mileagePenalty: 'মাইলেজ জরিমানা',
            returnFees: 'ফেরত ফি',
            buyout: 'ক্রয়',
            downPayment: 'ডাউন পেমেন্ট',
            loanFees: 'ঋণ ফি',
            registrationFees: 'নিবন্ধন ফি',
            resaleValue: 'পুনর্বিক্রয় মূল্য',
            totalPaid: 'মোট পরিশোধিত',
            residualValue: 'অবশিষ্ট মূল্য',
            netCost: 'নিট খরচ',
            vehicleValue: 'গাড়ির মূল্য',
            costBreakdownByScenario: 'দৃশ্যকল্প অনুসারে খরচ বিবরণ',
            category: 'বিভাগ',
            years: 'বছর',
            bestChoice: 'সেরা পছন্দ',
            bothEquivalent: 'উভয় বিকল্প সমান',
            save: 'সংরক্ষণ',
            details: 'বিস্তারিত',
            totalCostNote: 'মোট খরচ = মোট পরিশোধিত - পুনর্বিক্রয়ে গাড়ির মূল্য',
            netCostByDuration: 'সময়কাল অনুযায়ী নিট খরচ'
        },
        footer: 'সমস্ত গণনা অনুমান। ব্যক্তিগত পরামর্শের জন্য একজন আর্থিক উপদেষ্টার সাথে পরামর্শ করুন।'
    },
    
    ru: {
        name: 'Русский',
        flag: '🇷🇺',
        pageTitle: 'Сравнение вариантов оплаты автомобиля',
        header: {
            title: 'Сравнение вариантов оплаты автомобиля',
            subtitle: 'Сравните различные варианты оплаты, чтобы найти лучшее предложение'
        },
        paymentTypes: {
            label: 'Тип оплаты',
            select: 'Выберите тип оплаты',
            cash: 'Покупка за наличные',
            loan: 'Банковский кредит',
            lld: 'Операционный лизинг',
            loa: 'Финансовый лизинг'
        },
        options: {
            optionA: 'Вариант A',
            optionB: 'Вариант B'
        },
        fields: {
            condition: 'Состояние автомобиля',
            new: 'Новый',
            used: 'Подержанный',
            currentMileage: 'Текущий пробег (км)',
            vehiclePrice: 'Цена автомобиля',
            downPayment: 'Первоначальный взнос',
            interestRate: 'Процентная ставка (%)',
            loanDuration: 'Срок кредита (месяцы)',
            monthlyPayment: 'Ежемесячный платёж',
            leaseDuration: 'Срок лизинга (месяцы)',
            buyoutPrice: 'Окончательная цена выкупа',
            mileageLimit: 'Годовой лимит пробега (км)',
            initialPayment: 'Первый платёж',
            actualMileage: 'Фактический годовой пробег (км)',
            insurance: 'Годовая страховка',
            maintenance: 'Годовое обслуживание',
            loanFees: 'Комиссия за кредит',
            registrationFees: 'Регистрационные сборы',
            returnFees: 'Сборы за возврат',
            maintenanceIncluded: 'Обслуживание включено в ежемесячный платёж',
            advancedOptions: 'Расширенные параметры'
        },
        descriptions: {
            lld: 'Вы платите ежемесячно и продлеваете контракты по мере необходимости - без владения',
            loa: 'В конце лизинга вы можете выкупить автомобиль по цене выкупа или вернуть его'
        },
        compare: {
            button: 'Сравнить варианты',
            results: 'Результаты сравнения',
            scenariosSubtitle: 'Сравните общую стоимость в зависимости от того, как долго вы планируете владеть автомобилем перед продажей',
            keep3Years: 'Владеть 3 года',
            keep5Years: 'Владеть 5 лет',
            keep7Years: 'Владеть 7 лет',
            ownershipDuration: 'Срок владения до перепродажи',
            totalCost: 'Общая стоимость',
            winner: 'Лучший вариант',
            showCharts: 'Показать графики',
            hideCharts: 'Скрыть графики',
            detailedBreakdown: 'Подробная разбивка'
        },
        breakdown: {
            monthlyPayments: 'Ежемесячные платежи',
            insurance: 'Страховка',
            maintenance: 'Обслуживание',
            mileagePenalty: 'Штраф за пробег',
            returnFees: 'Сборы за возврат',
            buyout: 'Выкуп',
            downPayment: 'Первоначальный взнос',
            loanFees: 'Комиссия за кредит',
            registrationFees: 'Регистрационные сборы',
            resaleValue: 'Стоимость перепродажи',
            totalPaid: 'Всего заплачено',
            residualValue: 'Остаточная стоимость',
            netCost: 'Чистая стоимость',
            vehicleValue: 'Стоимость автомобиля',
            costBreakdownByScenario: 'Разбивка затрат по сценариям',
            category: 'Категория',
            years: 'Лет',
            bestChoice: 'Лучший выбор',
            bothEquivalent: 'Оба варианта эквивалентны',
            save: 'Сэкономить',
            details: 'Подробности',
            totalCostNote: 'Общая стоимость = Всего заплачено - Стоимость автомобиля при перепродаже',
            netCostByDuration: 'Чистая стоимость по срокам'
        },
        footer: 'Все расчёты являются приблизительными. Обратитесь к финансовому консультанту за персональной консультацией.'
    },
    
    pt: {
        name: 'Português',
        flag: '🇧🇷',
        pageTitle: 'Comparação de Opções de Financiamento de Veículos',
        header: {
            title: 'Comparação de Opções de Pagamento de Veículos',
            subtitle: 'Compare diferentes opções de pagamento para encontrar o melhor negócio'
        },
        paymentTypes: {
            label: 'Tipo de Pagamento',
            select: 'Selecione um tipo de pagamento',
            cash: 'Compra à Vista',
            loan: 'Financiamento Bancário',
            lld: 'Leasing Operacional',
            loa: 'Leasing Financeiro'
        },
        options: {
            optionA: 'Opção A',
            optionB: 'Opção B'
        },
        fields: {
            condition: 'Condição do Veículo',
            new: 'Novo',
            used: 'Usado',
            currentMileage: 'Quilometragem Atual (km)',
            vehiclePrice: 'Preço do Veículo',
            downPayment: 'Entrada',
            interestRate: 'Taxa de Juros (%)',
            loanDuration: 'Prazo do Financiamento (meses)',
            monthlyPayment: 'Pagamento Mensal',
            leaseDuration: 'Prazo do Leasing (meses)',
            buyoutPrice: 'Preço de Compra Final',
            mileageLimit: 'Limite de Quilometragem Anual (km)',
            initialPayment: 'Pagamento Inicial',
            actualMileage: 'Quilometragem Anual Real (km)',
            insurance: 'Seguro Anual',
            maintenance: 'Manutenção Anual',
            loanFees: 'Taxas de Financiamento',
            registrationFees: 'Taxas de Registro',
            returnFees: 'Taxas de Devolução',
            maintenanceIncluded: 'Manutenção incluída no pagamento mensal',
            advancedOptions: 'Opções Avançadas'
        },
        descriptions: {
            lld: 'Você paga mensalmente e renova contratos conforme necessário - sem propriedade',
            loa: 'No final do leasing, você pode comprar o veículo pelo preço de compra ou devolvê-lo'
        },
        compare: {
            button: 'Comparar Opções',
            results: 'Resultados da Comparação',
            scenariosSubtitle: 'Compare o custo total com base em quanto tempo você planeja manter o veículo antes de vendê-lo',
            keep3Years: 'Manter por 3 Anos',
            keep5Years: 'Manter por 5 Anos',
            keep7Years: 'Manter por 7 Anos',
            ownershipDuration: 'Duração da propriedade antes da revenda',
            totalCost: 'Custo Total',
            winner: 'Melhor Opção',
            showCharts: 'Mostrar Gráficos',
            hideCharts: 'Ocultar Gráficos',
            detailedBreakdown: 'Detalhamento Completo'
        },
        breakdown: {
            monthlyPayments: 'Pagamentos Mensais',
            insurance: 'Seguro',
            maintenance: 'Manutenção',
            mileagePenalty: 'Multa por Quilometragem',
            returnFees: 'Taxas de Devolução',
            buyout: 'Compra',
            downPayment: 'Entrada',
            loanFees: 'Taxas de Financiamento',
            registrationFees: 'Taxas de Registro',
            resaleValue: 'Valor de Revenda',
            totalPaid: 'Total Pago',
            residualValue: 'Valor Residual',
            netCost: 'Custo Líquido',
            vehicleValue: 'Valor do Veículo',
            costBreakdownByScenario: 'Detalhamento de Custos por Cenário',
            category: 'Categoria',
            years: 'Anos',
            bestChoice: 'Melhor Escolha',
            bothEquivalent: 'Ambas as opções equivalentes',
            save: 'Economizar',
            details: 'Detalhes',
            totalCostNote: 'Custo Total = Total Pago - Valor do Veículo na revenda',
            netCostByDuration: 'Custo Líquido por Duração'
        },
        footer: 'Todos os cálculos são estimativas. Consulte um consultor financeiro para aconselhamento personalizado.'
    },
    
    id: {
        name: 'Bahasa Indonesia',
        flag: '🇮🇩',
        pageTitle: 'Perbandingan Opsi Pembayaran Kendaraan',
        header: {
            title: 'Perbandingan Opsi Pembayaran Kendaraan',
            subtitle: 'Bandingkan berbagai opsi pembayaran untuk menemukan penawaran terbaik'
        },
        paymentTypes: {
            label: 'Tipe Pembayaran',
            select: 'Pilih tipe pembayaran',
            cash: 'Pembelian Tunai',
            loan: 'Pinjaman Bank',
            lld: 'Sewa Operasional',
            loa: 'Sewa Pembiayaan'
        },
        options: {
            optionA: 'Opsi A',
            optionB: 'Opsi B'
        },
        fields: {
            condition: 'Kondisi Kendaraan',
            new: 'Baru',
            used: 'Bekas',
            currentMileage: 'Jarak Tempuh Saat Ini (km)',
            vehiclePrice: 'Harga Kendaraan',
            downPayment: 'Uang Muka',
            interestRate: 'Suku Bunga (%)',
            loanDuration: 'Jangka Waktu Pinjaman (bulan)',
            monthlyPayment: 'Pembayaran Bulanan',
            leaseDuration: 'Jangka Waktu Sewa (bulan)',
            buyoutPrice: 'Harga Pembelian Akhir',
            mileageLimit: 'Batas Jarak Tempuh Tahunan (km)',
            initialPayment: 'Pembayaran Awal',
            actualMileage: 'Jarak Tempuh Tahunan Aktual (km)',
            insurance: 'Asuransi Tahunan',
            maintenance: 'Perawatan Tahunan',
            loanFees: 'Biaya Pinjaman',
            registrationFees: 'Biaya Registrasi',
            returnFees: 'Biaya Pengembalian',
            maintenanceIncluded: 'Perawatan termasuk dalam pembayaran bulanan',
            advancedOptions: 'Opsi Lanjutan'
        },
        descriptions: {
            lld: 'Anda membayar bulanan dan memperbarui kontrak sesuai kebutuhan - tanpa kepemilikan',
            loa: 'Di akhir sewa, Anda dapat membeli kendaraan dengan harga pembelian atau mengembalikannya'
        },
        compare: {
            button: 'Bandingkan Opsi',
            results: 'Hasil Perbandingan',
            scenariosSubtitle: 'Bandingkan total biaya berdasarkan berapa lama Anda berencana menyimpan kendaraan sebelum menjualnya',
            keep3Years: 'Simpan 3 Tahun',
            keep5Years: 'Simpan 5 Tahun',
            keep7Years: 'Simpan 7 Tahun',
            ownershipDuration: 'Durasi kepemilikan sebelum dijual kembali',
            totalCost: 'Total Biaya',
            winner: 'Opsi Terbaik',
            showCharts: 'Tampilkan Grafik',
            hideCharts: 'Sembunyikan Grafik',
            detailedBreakdown: 'Rincian Detail'
        },
        breakdown: {
            monthlyPayments: 'Pembayaran Bulanan',
            insurance: 'Asuransi',
            maintenance: 'Perawatan',
            mileagePenalty: 'Denda Jarak Tempuh',
            returnFees: 'Biaya Pengembalian',
            buyout: 'Pembelian',
            downPayment: 'Uang Muka',
            loanFees: 'Biaya Pinjaman',
            registrationFees: 'Biaya Registrasi',
            resaleValue: 'Nilai Jual Kembali',
            totalPaid: 'Total Dibayar',
            residualValue: 'Nilai Residual',
            netCost: 'Biaya Bersih',
            vehicleValue: 'Nilai Kendaraan',
            costBreakdownByScenario: 'Rincian Biaya per Skenario',
            category: 'Kategori',
            years: 'Tahun',
            bestChoice: 'Pilihan Terbaik',
            bothEquivalent: 'Kedua opsi setara',
            save: 'Hemat',
            details: 'Detail',
            totalCostNote: 'Total Biaya = Total Dibayar - Nilai Kendaraan saat dijual kembali',
            netCostByDuration: 'Biaya Bersih per Durasi'
        },
        footer: 'Semua perhitungan adalah perkiraan. Konsultasikan dengan penasihat keuangan untuk saran yang dipersonalisasi.'
    }
};

// ========== i18n Functions ==========
let currentLanguage = 'en';

function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    const langCode = browserLang.split('-')[0].toLowerCase();
    
    // Map language codes to our translations
    const langMap = {
        'en': 'en',
        'es': 'es',
        'fr': 'fr',
        'zh': 'zh',
        'hi': 'hi',
        'ar': 'ar',
        'bn': 'bn',
        'ru': 'ru',
        'pt': 'pt',
        'id': 'id'
    };
    
    return langMap[langCode] || 'en'; // Fallback to English
}

function setLanguage(lang) {
    if (!translations[lang]) {
        console.warn(`Language ${lang} not found, falling back to English`);
        lang = 'en';
    }
    
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);
    updatePageTranslations();
    
    // Update SEO meta tags
    if (typeof updateMetaTags === 'function') {
        updateMetaTags(lang);
    }
    
    // Update language selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = lang;
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Set RTL for Arabic
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }
}

function t(key) {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            console.warn(`Translation key not found: ${key}`);
            return key;
        }
    }
    
    return value || key;
}

function updatePageTranslations() {
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) pageTitle.textContent = t('pageTitle');
    
    // Update header
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) headerTitle.textContent = t('header.title');
    
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) subtitle.textContent = t('header.subtitle');
    
    // Update option titles
    const optionATitleEl = document.querySelector('#optionA .panel-header h2');
    if (optionATitleEl) optionATitleEl.textContent = t('options.optionA');
    
    const optionBTitleEl = document.querySelector('#optionB .panel-header h2');
    if (optionBTitleEl) optionBTitleEl.textContent = t('options.optionB');
    
    // Update payment type selectors
    updatePaymentTypeSelector('paymentTypeA');
    updatePaymentTypeSelector('paymentTypeB');
    
    // Update compare button
    const compareBtn = document.getElementById('compareBtn');
    if (compareBtn) compareBtn.textContent = t('compare.button');
    
    // Update footer
    const footer = document.querySelector('footer p');
    if (footer) footer.textContent = t('footer');
    
    // Update results section (even if hidden, so it's ready when displayed)
    const resultsSection = document.getElementById('results');
    if (resultsSection) {
        const resultsTitle = resultsSection.querySelector('h2');
        if (resultsTitle) resultsTitle.textContent = t('compare.results');
        
        const scenariosSubtitle = resultsSection.querySelector('.scenarios-subtitle');
        if (scenariosSubtitle) scenariosSubtitle.textContent = t('compare.scenariosSubtitle');
        
        // Update scenario cards
        const scenarioCards = resultsSection.querySelectorAll('.scenario-card h3');
        if (scenarioCards[0]) scenarioCards[0].textContent = t('compare.keep3Years');
        if (scenarioCards[1]) scenarioCards[1].textContent = t('compare.keep5Years');
        if (scenarioCards[2]) scenarioCards[2].textContent = t('compare.keep7Years');
        
        const scenarioDescriptions = resultsSection.querySelectorAll('.scenario-description');
        scenarioDescriptions.forEach(desc => {
            desc.textContent = t('compare.ownershipDuration');
        });
        
        // Update toggle charts button
        const toggleCharts = document.getElementById('toggleCharts');
        if (toggleCharts) {
            const chartsSection = document.getElementById('chartsSection');
            toggleCharts.textContent = chartsSection.style.display === 'none' ? 
                t('compare.showCharts') : t('compare.hideCharts');
        }
        
        // Update details summary
        const detailsSummary = document.querySelector('.details-section summary');
        if (detailsSummary) detailsSummary.textContent = t('compare.detailedBreakdown');
    }
    
    // Re-render forms if they exist (only if renderForm is defined)
    if (typeof renderForm === 'function' && typeof state !== 'undefined') {
        const stateA = state?.optionA;
        const stateB = state?.optionB;
        
        if (stateA?.type) {
            renderForm('formA', 'optionA', stateA.type);
        }
        if (stateB?.type) {
            renderForm('formB', 'optionB', stateB.type);
        }
    }
}

function updatePaymentTypeSelector(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    const currentValue = select.value;
    const label = select.previousElementSibling;
    
    if (label) label.textContent = t('paymentTypes.label');
    
    select.innerHTML = `
        <option value="">${t('paymentTypes.select')}</option>
        <option value="cash">${t('paymentTypes.cash')}</option>
        <option value="loan">${t('paymentTypes.loan')}</option>
        <option value="lld">${t('paymentTypes.lld')}</option>
        <option value="loa">${t('paymentTypes.loa')}</option>
    `;
    
    select.value = currentValue;
}

function initializeI18n() {
    // Check for saved language preference or detect browser language
    const savedLanguage = localStorage.getItem('preferredLanguage');
    const initialLanguage = savedLanguage || detectBrowserLanguage();
    
    setLanguage(initialLanguage);
    
    // Initialize SEO meta tags
    if (typeof updateMetaTags === 'function') {
        updateMetaTags(initialLanguage);
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, t, setLanguage, initializeI18n, currentLanguage };
}
