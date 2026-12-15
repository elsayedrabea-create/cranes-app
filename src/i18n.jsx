import { createContext, useContext, useEffect, useState } from 'react'

const DICT = {
  ar: {
    appName: 'ونشات حديد عز – الأسياخ',
    pilot: 'نسخة تجريبية – بيانات وهمية',
    home: 'الرئيسية', cranes: 'الونشات', breakdowns: 'الأعطال', more: 'المزيد',
    total: 'إجمالي الونشات', inService: 'شغال', down: 'واقف', underRepair: 'تحت الإصلاح', outOfService: 'خارج الخدمة',
    search: 'ابحث بالكود أو الاسم…', all: 'الكل',
    capacity: 'الحمولة', ton: 'طن', aux: 'مساعد', loadType: 'نوع الحمل', method: 'طريقة الرفع',
    areaGroup: 'مجموعة المنطقة', maintTeam: 'فريق الصيانة', standby: 'له ونش احتياطي', yes: 'نعم', no: 'لا',
    tbc: 'لم يتأكد بعد', reportBreakdown: 'بلّغ عن عطل', comingSoon: 'قريبًا – في الخطوة 3',
    breakdownsSoon: 'تسجيل الأعطال بالـ QR جاي في الخطوة 3. الشاشة دي هتعرض الأعطال المفتوحة وحالتها.',
    language: 'اللغة', install: 'تسطيب الأبليكشن على الموبايل',
    installAndroid: 'أندرويد (Chrome): القائمة ⋮ ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
    installIos: 'آيفون (Safari): زرار المشاركة ⬆︎ ← «إضافة إلى الشاشة الرئيسية».',
    version: 'الإصدار', notFound: 'الونش ده مش موجود', back: 'رجوع',
    offline: 'أنت أوفلاين – الأبليكشن شغال من النسخة المحفوظة',
    open3d: 'افتح النموذج ثلاثي الأبعاد', twinHint: 'اسحب للتدوير، قرّب بإصبعين، اضغط على أي جزء',
    parts: 'أجزاء الونش', healthOk: 'سليم', healthWarn: 'يحتاج متابعة', healthBad: 'خطر / عطل',
    part_girder: 'الكمرات (الجسر)', part_wheels: 'العجل وعربات الأطراف', part_trolley: 'العربة (الترولي)',
    part_hoist: 'الرافعة (الدرام والموتور)', part_brake: 'الفرامل', part_rope: 'الحبل السلك',
    part_device: 'أداة الرفع (خطاف / مغناطيس / جردل)', part_cabin: 'الكابينة',
    twinDummy: 'كل القراءات وهمية للتجربة.', span: 'البحر (المسافة بين القضبان)',
  },
  en: {
    appName: 'EZDK Cranes – Rebars',
    pilot: 'Pilot – dummy data',
    home: 'Home', cranes: 'Cranes', breakdowns: 'Breakdowns', more: 'More',
    total: 'Total cranes', inService: 'In service', down: 'Down', underRepair: 'Under repair', outOfService: 'Out of service',
    search: 'Search code or name…', all: 'All',
    capacity: 'Capacity', ton: 't', aux: 'aux', loadType: 'Load type', method: 'Lifting method',
    areaGroup: 'Area group', maintTeam: 'Maintenance team', standby: 'Has standby crane', yes: 'Yes', no: 'No',
    tbc: 'to be confirmed', reportBreakdown: 'Report breakdown', comingSoon: 'Coming in step 3',
    breakdownsSoon: 'QR breakdown logging arrives in step 3. This screen will list open breakdowns and their status.',
    language: 'Language', install: 'Install on your phone',
    installAndroid: 'Android (Chrome): menu ⋮ → "Install app" or "Add to Home screen".',
    installIos: 'iPhone (Safari): Share ⬆︎ → "Add to Home Screen".',
    version: 'Version', notFound: 'Crane not found', back: 'Back',
    offline: 'You are offline – running from the saved copy',
    open3d: 'Open 3D twin', twinHint: 'Drag to rotate, pinch to zoom, tap a part',
    parts: 'Crane parts', healthOk: 'Healthy', healthWarn: 'Needs attention', healthBad: 'Danger / fault',
    part_girder: 'Girders (bridge)', part_wheels: 'Wheels and end carriages', part_trolley: 'Trolley',
    part_hoist: 'Hoist (drum and motor)', part_brake: 'Brakes', part_rope: 'Wire rope',
    part_device: 'Lifting device (hook / magnet / bucket)', part_cabin: 'Cabin',
    twinDummy: 'All readings are dummy data for the pilot.', span: 'Span',
  },
}

const LangCtx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ar')
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  const t = (k) => DICT[lang][k] ?? k
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
