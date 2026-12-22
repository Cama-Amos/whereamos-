window.CROWD_API = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSej9AOehAaXSIgT25o4A0ZGs1_9mCF4L8ILkbY7KBn0y3gqBg/viewform?usp=pp_url&entry.1305897615=place&entry.1554212120=kind&entry.1859071951=11&entry.181134=22",
  key: "https://docs.google.com/spreadsheets/d/1IkmS1j6p80FvOtByoB_VNGrMGxDBPE2sYDOdLyHycoI/edit"
};

// קישור התשלום לעסקים. הדבק כאן קישור תשלום מספק סליקה
// (Grow / PayPlus / Tranzila / Stripe) וכפתור "מעבר לתשלום" יתחיל לעבוד.
// כל עוד הוא ריק — הכפתור שולח פנייה במייל במקום.
window.CROWD_PAY = { url: "" };

// מפתח Google Places — לבדיקת מקומות חדשים.
// חובה להגביל אותו ב-Google Cloud לכתובת האתר בלבד (HTTP referrer).
// כל עוד הוא ריק, הבדיקה נעשית מול OpenStreetMap בלבד.
window.CROWD_GOOGLE = { key: "" };
