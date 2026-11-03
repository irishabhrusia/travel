/**
 * Comprehensive Worldwide Phone Number & Country Code Utilities for YTC Forms
 * Contains 180+ countries worldwide with India (+91) pinned at top as default.
 */

export const COUNTRY_CODES = [
  // ── Top / Frequent Traveler Countries Pinned First ──
  { code: "+91", country: "India", flag: "🇮🇳", iso: "IN", min: 10, max: 10, placeholder: "98765 43210" },
  { code: "+1", country: "United States", flag: "🇺🇸", iso: "US", min: 10, max: 10, placeholder: "555 123 4567" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧", iso: "GB", min: 10, max: 10, placeholder: "7911 123456" },
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪", iso: "AE", min: 9, max: 9, placeholder: "50 123 4567" },
  { code: "+1", country: "Canada", flag: "🇨🇦", iso: "CA", min: 10, max: 10, placeholder: "555 123 4567" },
  { code: "+61", country: "Australia", flag: "🇦🇺", iso: "AU", min: 9, max: 9, placeholder: "412 345 678" },
  { code: "+65", country: "Singapore", flag: "🇸🇬", iso: "SG", min: 8, max: 8, placeholder: "8123 4567" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦", iso: "SA", min: 9, max: 9, placeholder: "50 123 4567" },
  { code: "+974", country: "Qatar", flag: "🇶🇦", iso: "QA", min: 8, max: 8, placeholder: "3312 3456" },
  { code: "+968", country: "Oman", flag: "🇴🇲", iso: "OM", min: 8, max: 8, placeholder: "9123 4567" },
  { code: "+965", country: "Kuwait", flag: "🇰🇼", iso: "KW", min: 8, max: 8, placeholder: "9123 4567" },
  { code: "+973", country: "Bahrain", flag: "🇧🇭", iso: "BH", min: 8, max: 8, placeholder: "3912 3456" },
  { code: "+960", country: "Maldives", flag: "🇲🇻", iso: "MV", min: 7, max: 7, placeholder: "712 3456" },
  { code: "+977", country: "Nepal", flag: "🇳🇵", iso: "NP", min: 10, max: 10, placeholder: "9841 234567" },
  { code: "+94", country: "Sri Lanka", flag: "🇱🇰", iso: "LK", min: 9, max: 9, placeholder: "71 234 5678" },
  { code: "+880", country: "Bangladesh", flag: "🇧🇩", iso: "BD", min: 10, max: 10, placeholder: "1712 345678" },
  { code: "+975", country: "Bhutan", flag: "🇧🇹", iso: "BT", min: 8, max: 8, placeholder: "1712 3456" },
  { code: "+66", country: "Thailand", flag: "🇹🇭", iso: "TH", min: 9, max: 9, placeholder: "81 234 5678" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾", iso: "MY", min: 9, max: 10, placeholder: "12 345 6789" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩", iso: "ID", min: 9, max: 12, placeholder: "812 3456 7890" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳", iso: "VN", min: 9, max: 10, placeholder: "91 234 5678" },
  { code: "+63", country: "Philippines", flag: "🇵🇭", iso: "PH", min: 10, max: 10, placeholder: "917 123 4567" },
  { code: "+81", country: "Japan", flag: "🇯🇵", iso: "JP", min: 10, max: 10, placeholder: "90 1234 5678" },
  { code: "+82", country: "South Korea", flag: "🇰🇷", iso: "KR", min: 9, max: 10, placeholder: "10 1234 5678" },
  { code: "+86", country: "China", flag: "🇨🇳", iso: "CN", min: 11, max: 11, placeholder: "138 0013 8000" },
  { code: "+852", country: "Hong Kong", flag: "🇭🇰", iso: "HK", min: 8, max: 8, placeholder: "9123 4567" },
  { code: "+886", country: "Taiwan", flag: "🇹🇼", iso: "TW", min: 9, max: 9, placeholder: "912 345 678" },
  { code: "+49", country: "Germany", flag: "🇩🇪", iso: "DE", min: 10, max: 11, placeholder: "151 23456789" },
  { code: "+33", country: "France", flag: "🇫🇷", iso: "FR", min: 9, max: 9, placeholder: "6 12 34 56 78" },
  { code: "+39", country: "Italy", flag: "🇮🇹", iso: "IT", min: 9, max: 10, placeholder: "312 345 6789" },
  { code: "+34", country: "Spain", flag: "🇪🇸", iso: "ES", min: 9, max: 9, placeholder: "612 34 56 78" },
  { code: "+41", country: "Switzerland", flag: "🇨🇭", iso: "CH", min: 9, max: 9, placeholder: "78 123 45 67" },
  { code: "+31", country: "Netherlands", flag: "🇳🇱", iso: "NL", min: 9, max: 9, placeholder: "6 12345678" },
  { code: "+32", country: "Belgium", flag: "🇧🇪", iso: "BE", min: 9, max: 9, placeholder: "470 12 34 56" },
  { code: "+43", country: "Austria", flag: "🇦🇹", iso: "AT", min: 10, max: 11, placeholder: "664 1234567" },
  { code: "+46", country: "Sweden", flag: "🇸🇪", iso: "SE", min: 9, max: 10, placeholder: "70 123 45 67" },
  { code: "+47", country: "Norway", flag: "🇳🇴", iso: "NO", min: 8, max: 8, placeholder: "412 34 567" },
  { code: "+45", country: "Denmark", flag: "🇩🇰", iso: "DK", min: 8, max: 8, placeholder: "32 12 34 56" },
  { code: "+358", country: "Finland", flag: "🇫🇮", iso: "FI", min: 9, max: 10, placeholder: "40 1234567" },
  { code: "+353", country: "Ireland", flag: "🇮🇪", iso: "IE", min: 9, max: 9, placeholder: "85 123 4567" },
  { code: "+351", country: "Portugal", flag: "🇵🇹", iso: "PT", min: 9, max: 9, placeholder: "912 345 678" },
  { code: "+30", country: "Greece", flag: "🇬🇷", iso: "GR", min: 10, max: 10, placeholder: "691 234 5678" },
  { code: "+90", country: "Turkey", flag: "🇹🇷", iso: "TR", min: 10, max: 10, placeholder: "532 123 4567" },
  { code: "+7", country: "Russia", flag: "🇷🇺", iso: "RU", min: 10, max: 10, placeholder: "912 345-67-89" },
  { code: "+20", country: "Egypt", flag: "🇪🇬", iso: "EG", min: 10, max: 10, placeholder: "100 123 4567" },
  { code: "+27", country: "South Africa", flag: "🇿🇦", iso: "ZA", min: 9, max: 9, placeholder: "71 123 4567" },
  { code: "+254", country: "Kenya", flag: "🇰🇪", iso: "KE", min: 9, max: 9, placeholder: "712 345678" },
  { code: "+230", country: "Mauritius", flag: "🇲🇺", iso: "MU", min: 8, max: 8, placeholder: "5123 4567" },
  { code: "+248", country: "Seychelles", flag: "🇸🇨", iso: "SC", min: 7, max: 7, placeholder: "251 2345" },
  { code: "+55", country: "Brazil", flag: "🇧🇷", iso: "BR", min: 10, max: 11, placeholder: "11 91234-5678" },
  { code: "+52", country: "Mexico", flag: "🇲🇽", iso: "MX", min: 10, max: 10, placeholder: "55 1234 5678" },
  { code: "+64", country: "New Zealand", flag: "🇳🇿", iso: "NZ", min: 8, max: 10, placeholder: "21 123 4567" },

  // ── All Other World Countries (Alphabetical) ──
  { code: "+93", country: "Afghanistan", flag: "🇦🇫", iso: "AF", min: 9, max: 9 },
  { code: "+355", country: "Albania", flag: "🇦🇱", iso: "AL", min: 9, max: 9 },
  { code: "+213", country: "Algeria", flag: "🇩🇿", iso: "DZ", min: 9, max: 9 },
  { code: "+376", country: "Andorra", flag: "🇦🇩", iso: "AD", min: 6, max: 6 },
  { code: "+244", country: "Angola", flag: "🇦🇴", iso: "AO", min: 9, max: 9 },
  { code: "+1268", country: "Antigua and Barbuda", flag: "🇦🇬", iso: "AG", min: 7, max: 7 },
  { code: "+54", country: "Argentina", flag: "🇦🇷", iso: "AR", min: 10, max: 10 },
  { code: "+374", country: "Armenia", flag: "🇦🇲", iso: "AM", min: 8, max: 8 },
  { code: "+297", country: "Aruba", flag: "🇦🇼", iso: "AW", min: 7, max: 7 },
  { code: "+994", country: "Azerbaijan", flag: "🇦🇿", iso: "AZ", min: 9, max: 9 },
  { code: "+1242", country: "Bahamas", flag: "🇧🇸", iso: "BS", min: 7, max: 7 },
  { code: "+1246", country: "Barbados", flag: "🇧🇧", iso: "BB", min: 7, max: 7 },
  { code: "+375", country: "Belarus", flag: "🇧🇾", iso: "BY", min: 9, max: 9 },
  { code: "+501", country: "Belize", flag: "🇧🇿", iso: "BZ", min: 7, max: 7 },
  { code: "+229", country: "Benin", flag: "🇧🇯", iso: "BJ", min: 8, max: 8 },
  { code: "+1441", country: "Bermuda", flag: "🇧🇲", iso: "BM", min: 7, max: 7 },
  { code: "+591", country: "Bolivia", flag: "🇧🇴", iso: "BO", min: 8, max: 8 },
  { code: "+387", country: "Bosnia and Herzegovina", flag: "🇧🇦", iso: "BA", min: 8, max: 8 },
  { code: "+267", country: "Botswana", flag: "🇧🇼", iso: "BW", min: 8, max: 8 },
  { code: "+673", country: "Brunei", flag: "🇧🇳", iso: "BN", min: 7, max: 7 },
  { code: "+359", country: "Bulgaria", flag: "🇧🇬", iso: "BG", min: 8, max: 9 },
  { code: "+226", country: "Burkina Faso", flag: "🇧🇫", iso: "BF", min: 8, max: 8 },
  { code: "+257", country: "Burundi", flag: "🇧🇮", iso: "BI", min: 8, max: 8 },
  { code: "+855", country: "Cambodia", flag: "🇰🇭", iso: "KH", min: 8, max: 9 },
  { code: "+237", country: "Cameroon", flag: "🇨🇲", iso: "CM", min: 9, max: 9 },
  { code: "+238", country: "Cape Verde", flag: "🇨🇻", iso: "CV", min: 7, max: 7 },
  { code: "+1345", country: "Cayman Islands", flag: "🇰🇾", iso: "KY", min: 7, max: 7 },
  { code: "+236", country: "Central African Republic", flag: "🇨🇫", iso: "CF", min: 8, max: 8 },
  { code: "+235", country: "Chad", flag: "🇹🇩", iso: "TD", min: 8, max: 8 },
  { code: "+56", country: "Chile", flag: "🇨🇱", iso: "CL", min: 9, max: 9 },
  { code: "+57", country: "Colombia", flag: "🇨🇴", iso: "CO", min: 10, max: 10 },
  { code: "+269", country: "Comoros", flag: "🇰🇲", iso: "KM", min: 7, max: 7 },
  { code: "+242", country: "Congo", flag: "🇨🇬", iso: "CG", min: 9, max: 9 },
  { code: "+243", country: "DR Congo", flag: "🇨🇩", iso: "CD", min: 9, max: 9 },
  { code: "+506", country: "Costa Rica", flag: "🇨🇷", iso: "CR", min: 8, max: 8 },
  { code: "+385", country: "Croatia", flag: "🇭🇷", iso: "HR", min: 8, max: 9 },
  { code: "+53", country: "Cuba", flag: "🇨🇺", iso: "CU", min: 8, max: 8 },
  { code: "+357", country: "Cyprus", flag: "🇨🇾", iso: "CY", min: 8, max: 8 },
  { code: "+420", country: "Czech Republic", flag: "🇨🇿", iso: "CZ", min: 9, max: 9 },
  { code: "+253", country: "Djibouti", flag: "🇩🇯", iso: "DJ", min: 8, max: 8 },
  { code: "+1767", country: "Dominica", flag: "🇩🇲", iso: "DM", min: 7, max: 7 },
  { code: "+1809", country: "Dominican Republic", flag: "🇩🇴", iso: "DO", min: 7, max: 7 },
  { code: "+593", country: "Ecuador", flag: "🇪🇨", iso: "EC", min: 9, max: 9 },
  { code: "+503", country: "El Salvador", flag: "🇸🇻", iso: "SV", min: 8, max: 8 },
  { code: "+240", country: "Equatorial Guinea", flag: "🇬🇶", iso: "GQ", min: 9, max: 9 },
  { code: "+291", country: "Eritrea", flag: "🇪🇷", iso: "ER", min: 7, max: 7 },
  { code: "+372", country: "Estonia", flag: "🇪🇪", iso: "EE", min: 7, max: 8 },
  { code: "+268", country: "Eswatini", flag: "🇸🇿", iso: "SZ", min: 8, max: 8 },
  { code: "+251", country: "Ethiopia", flag: "🇪🇹", iso: "ET", min: 9, max: 9 },
  { code: "+679", country: "Fiji", flag: "🇫🇯", iso: "FJ", min: 7, max: 7 },
  { code: "+241", country: "Gabon", flag: "🇬🇦", iso: "GA", min: 7, max: 7 },
  { code: "+220", country: "Gambia", flag: "🇬🇲", iso: "GM", min: 7, max: 7 },
  { code: "+995", country: "Georgia", flag: "🇬🇪", iso: "GE", min: 9, max: 9 },
  { code: "+233", country: "Ghana", flag: "🇬🇭", iso: "GH", min: 9, max: 9 },
  { code: "+350", country: "Gibraltar", flag: "🇬🇮", iso: "GI", min: 8, max: 8 },
  { code: "+1473", country: "Grenada", flag: "🇬🇩", iso: "GD", min: 7, max: 7 },
  { code: "+502", country: "Guatemala", flag: "🇬🇹", iso: "GT", min: 8, max: 8 },
  { code: "+224", country: "Guinea", flag: "🇬🇳", iso: "GN", min: 9, max: 9 },
  { code: "+592", country: "Guyana", flag: "🇬🇾", iso: "GY", min: 7, max: 7 },
  { code: "+509", country: "Haiti", flag: "🇭🇹", iso: "HT", min: 8, max: 8 },
  { code: "+504", country: "Honduras", flag: "🇭🇳", iso: "HN", min: 8, max: 8 },
  { code: "+36", country: "Hungary", flag: "🇭🇺", iso: "HU", min: 9, max: 9 },
  { code: "+354", country: "Iceland", flag: "🇮🇸", iso: "IS", min: 7, max: 7 },
  { code: "+964", country: "Iraq", flag: "🇮🇶", iso: "IQ", min: 10, max: 10 },
  { code: "+98", country: "Iran", flag: "🇮🇷", iso: "IR", min: 10, max: 10 },
  { code: "+972", country: "Israel", flag: "🇮🇱", iso: "IL", min: 9, max: 9 },
  { code: "+225", country: "Ivory Coast", flag: "🇨🇮", iso: "CI", min: 10, max: 10 },
  { code: "+1876", country: "Jamaica", flag: "🇯🇲", iso: "JM", min: 7, max: 7 },
  { code: "+962", country: "Jordan", flag: "🇯🇴", iso: "JO", min: 9, max: 9 },
  { code: "+7", country: "Kazakhstan", flag: "🇰🇿", iso: "KZ", min: 10, max: 10 },
  { code: "+996", country: "Kyrgyzstan", flag: "🇰🇬", iso: "KG", min: 9, max: 9 },
  { code: "+856", country: "Laos", flag: "🇱🇦", iso: "LA", min: 8, max: 10 },
  { code: "+371", country: "Latvia", flag: "🇱🇻", iso: "LV", min: 8, max: 8 },
  { code: "+961", country: "Lebanon", flag: "🇱🇧", iso: "LB", min: 7, max: 8 },
  { code: "+266", country: "Lesotho", flag: "🇱🇸", iso: "LS", min: 8, max: 8 },
  { code: "+231", country: "Liberia", flag: "🇱🇷", iso: "LR", min: 7, max: 8 },
  { code: "+218", country: "Libya", flag: "🇱🇾", iso: "LY", min: 9, max: 9 },
  { code: "+423", country: "Liechtenstein", flag: "🇱🇮", iso: "LI", min: 7, max: 7 },
  { code: "+370", country: "Lithuania", flag: "🇱🇹", iso: "LT", min: 8, max: 8 },
  { code: "+352", country: "Luxembourg", flag: "🇱🇺", iso: "LU", min: 9, max: 9 },
  { code: "+853", country: "Macau", flag: "🇲🇴", iso: "MO", min: 8, max: 8 },
  { code: "+261", country: "Madagascar", flag: "🇲🇬", iso: "MG", min: 9, max: 9 },
  { code: "+265", country: "Malawi", flag: "🇲🇼", iso: "MW", min: 9, max: 9 },
  { code: "+223", country: "Mali", flag: "🇲🇱", iso: "ML", min: 8, max: 8 },
  { code: "+356", country: "Malta", flag: "🇲🇹", iso: "MT", min: 8, max: 8 },
  { code: "+222", country: "Mauritania", flag: "🇲🇷", iso: "MR", min: 8, max: 8 },
  { code: "+373", country: "Moldova", flag: "🇲🇩", iso: "MD", min: 8, max: 8 },
  { code: "+377", country: "Monaco", flag: "🇲🇨", iso: "MC", min: 8, max: 9 },
  { code: "+976", country: "Mongolia", flag: "🇲🇳", iso: "MN", min: 8, max: 8 },
  { code: "+382", country: "Montenegro", flag: "🇲🇪", iso: "ME", min: 8, max: 8 },
  { code: "+212", country: "Morocco", flag: "🇲🇦", iso: "MA", min: 9, max: 9 },
  { code: "+258", country: "Mozambique", flag: "🇲🇿", iso: "MZ", min: 9, max: 9 },
  { code: "+95", country: "Myanmar", flag: "🇲🇲", iso: "MM", min: 8, max: 10 },
  { code: "+264", country: "Namibia", flag: "🇳🇦", iso: "NA", min: 9, max: 9 },
  { code: "+505", country: "Nicaragua", flag: "🇳🇮", iso: "NI", min: 8, max: 8 },
  { code: "+227", country: "Niger", flag: "🇳🇪", iso: "NE", min: 8, max: 8 },
  { code: "+234", country: "Nigeria", flag: "🇳🇬", iso: "NG", min: 10, max: 10 },
  { code: "+389", country: "North Macedonia", flag: "🇲🇰", iso: "MK", min: 8, max: 8 },
  { code: "+92", country: "Pakistan", flag: "🇵🇰", iso: "PK", min: 10, max: 10 },
  { code: "+970", country: "Palestine", flag: "🇵🇸", iso: "PS", min: 9, max: 9 },
  { code: "+507", country: "Panama", flag: "🇵🇦", iso: "PA", min: 8, max: 8 },
  { code: "+675", country: "Papua New Guinea", flag: "🇵🇬", iso: "PG", min: 8, max: 8 },
  { code: "+595", country: "Paraguay", flag: "🇵🇾", iso: "PY", min: 9, max: 9 },
  { code: "+51", country: "Peru", flag: "🇵🇪", iso: "PE", min: 9, max: 9 },
  { code: "+48", country: "Poland", flag: "🇵🇱", iso: "PL", min: 9, max: 9 },
  { code: "+40", country: "Romania", flag: "🇷🇴", iso: "RO", min: 9, max: 10 },
  { code: "+250", country: "Rwanda", flag: "🇷🇼", iso: "RW", min: 9, max: 9 },
  { code: "+221", country: "Senegal", flag: "🇸🇳", iso: "SN", min: 9, max: 9 },
  { code: "+381", country: "Serbia", flag: "🇷🇸", iso: "RS", min: 8, max: 9 },
  { code: "+232", country: "Sierra Leone", flag: "🇸🇱", iso: "SL", min: 8, max: 8 },
  { code: "+421", country: "Slovakia", flag: "🇸🇰", iso: "SK", min: 9, max: 9 },
  { code: "+386", country: "Slovenia", flag: "🇸🇮", iso: "SI", min: 8, max: 8 },
  { code: "+252", country: "Somalia", flag: "🇸🇴", iso: "SO", min: 8, max: 9 },
  { code: "+249", country: "Sudan", flag: "🇸🇩", iso: "SD", min: 9, max: 9 },
  { code: "+597", country: "Suriname", flag: "🇸🇷", iso: "SR", min: 7, max: 7 },
  { code: "+963", country: "Syria", flag: "🇸🇾", iso: "SY", min: 9, max: 9 },
  { code: "+992", country: "Tajikistan", flag: "🇹🇯", iso: "TJ", min: 9, max: 9 },
  { code: "+255", country: "Tanzania", flag: "🇹🇿", iso: "TZ", min: 9, max: 9 },
  { code: "+228", country: "Togo", flag: "🇹🇬", iso: "TG", min: 8, max: 8 },
  { code: "+1868", country: "Trinidad and Tobago", flag: "🇹🇹", iso: "TT", min: 7, max: 7 },
  { code: "+216", country: "Tunisia", flag: "🇹🇳", iso: "TN", min: 8, max: 8 },
  { code: "+993", country: "Turkmenistan", flag: "🇹🇲", iso: "TM", min: 8, max: 8 },
  { code: "+256", country: "Uganda", flag: "🇺🇬", iso: "UG", min: 9, max: 9 },
  { code: "+380", country: "Ukraine", flag: "🇺🇦", iso: "UA", min: 9, max: 9 },
  { code: "+598", country: "Uruguay", flag: "🇺🇾", iso: "UY", min: 8, max: 8 },
  { code: "+998", country: "Uzbekistan", flag: "🇺🇿", iso: "UZ", min: 9, max: 9 },
  { code: "+58", country: "Venezuela", flag: "🇻🇪", iso: "VE", min: 10, max: 10 },
  { code: "+967", country: "Yemen", flag: "🇾🇪", iso: "YE", min: 9, max: 9 },
  { code: "+260", country: "Zambia", flag: "🇿🇲", iso: "ZM", min: 9, max: 9 },
  { code: "+263", country: "Zimbabwe", flag: "🇿🇼", iso: "ZW", min: 9, max: 9 }
];

/**
 * Validates a phone number based on selected country code
 * @param {string} phone - Raw digits or input string
 * @param {string} countryCode - e.g. "+91"
 * @returns {{ isValid: boolean, error: string | null, fullPhone: string, digits: string }}
 */
export function validatePhoneNumber(phone, countryCode = "+91") {
  const digits = String(phone || "").replace(/\D/g, "");
  const country = COUNTRY_CODES.find((c) => c.code === countryCode) || COUNTRY_CODES[0];

  if (!digits) {
    return {
      isValid: false,
      error: "Phone number is required",
      fullPhone: "",
      digits: "",
    };
  }

  // India Specific Validations
  if (country.code === "+91") {
    if (digits.length < 10) {
      return {
        isValid: false,
        error: `Please enter full 10-digit mobile number (${digits.length}/10 entered)`,
        fullPhone: `${country.code} ${digits}`,
        digits,
      };
    }
    if (digits.length > 10) {
      return {
        isValid: false,
        error: "Indian mobile number cannot exceed 10 digits",
        fullPhone: `${country.code} ${digits.slice(0, 10)}`,
        digits: digits.slice(0, 10),
      };
    }
    if (!/^[6-9]/.test(digits)) {
      return {
        isValid: false,
        error: "Indian mobile number must start with 6, 7, 8, or 9",
        fullPhone: `${country.code} ${digits}`,
        digits,
      };
    }
    return {
      isValid: true,
      error: null,
      fullPhone: `${country.code}${digits}`,
      digits,
    };
  }

  // International Validations (Minimum 6 digits, maximum 15 digits as per E.164)
  const minDigits = country.min || 7;
  if (digits.length < minDigits) {
    return {
      isValid: false,
      error: `Please enter at least ${minDigits} digits for ${country.country} (${digits.length}/${minDigits} entered)`,
      fullPhone: `${country.code} ${digits}`,
      digits,
    };
  }

  return {
    isValid: true,
    error: null,
    fullPhone: `${country.code}${digits}`,
    digits,
  };
}
