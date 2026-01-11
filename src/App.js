import React, { useState, useEffect } from 'react';

const App = () => {
  const [toggles, setToggles] = useState({
    portCongestion: true,
    safetyOverlay: false,
    weatherAlert: false,
    compliance: false,
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [email, setEmail] = useState('commander.sarah@noaa.gov');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const [activityLog] = useState([
    { message: "Port congestion alert enabled - Singapore", time: "2h ago" },
    { message: "Weather insight module activated", time: "4h ago" },
    { message: "Compliance check passed - NOAA", time: "1d ago" },
    { message: "Anomaly security scan completed", time: "2d ago" }
  ]);

  useEffect(() => {
    const savedData = localStorage.getItem('profileData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setToggles(parsed.toggles || {});
      setTwoFactorEnabled(parsed.twoFactorEnabled || false);
      setEmail(parsed.email || '');
    }
  }, []);

  const toggleSwitch = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleTwoFactor = () => {
    setTwoFactorEnabled(prev => !prev);
  };

  const saveChanges = () => {
    const data = { toggles, twoFactorEnabled, email };
    localStorage.setItem('profileData', JSON.stringify(data));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const exportData = (format) => {
    const data = { toggles, twoFactorEnabled, email, activityLog, timestamp: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `profile-settings-${format.toUpperCase()}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-200 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-xl font-bold text-white">UP</span>
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                  User Profile & Intelligence Hub
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-6 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="xl:col-span-4 space-y-6">
            {/* Profile Card */}
            {/* PROFILE CARD */}
<div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 mb-6">
  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full">
    
    {/* LEFT SIDE: Profile */}
    <div className="flex items-center gap-4">
      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
        <span className="text-xl font-bold text-white">SA</span>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Commander Sarah</h2>
        <p className="text-blue-600 font-medium mb-2">Senior Maritime Analyst</p>

        <div className="inline-flex items-center gap-2 text-green-700 font-semibold text-sm bg-green-100 px-4 py-1.5 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          NOAA Active
        </div>
      </div>
    </div>

    {/* RIGHT SIDE: Vessel Region Coverage */}
    {/* RIGHT SIDE: Vessel Region Coverage */}
<div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 shadow-sm flex flex-col text-right w-[230px]">
  <span className="text-black-900 font-semibold text-sm">Vessel Region Coverage</span>
  <span className="text-gray-600 font-medium text-sm">Asia-Pacific & Indian Ocean</span>
</div>


  </div>
</div>

            

            {/* 4 TOGGLES ONLY */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { icon: "⚓", label: "Port Congestion", key: "portCongestion" },
                { icon: "🛡️", label: "Safety Overlay", key: "safetyOverlay" },
                { icon: "🌩️", label: "Weather Alert", key: "weatherAlert" },
                { icon: "📋", label: "Compliance", key: "compliance" },
              ].map(({ icon, label, key }) => {
                const isActive = toggles[key];
                return (
                  <div key={key} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all duration-200 hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-2xl">{icon}</div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={isActive} onChange={() => toggleSwitch(key)} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 border-2 border-gray-300 shadow-sm"></div>
                      </label>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">{label}</p>
                  </div>
                );
              })}
            </div>

            {/* EMAIL + PASSWORD + 2FA FIELDS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Email Field */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <label className="block text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  Email Alerts
                </label>
                <div className="relative">
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-medium"
                    placeholder="commander.sarah@noaa.gov"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">✉️</div>
                </div>
              </div>

              {/* Password Field */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <label className="block text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  Password
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-medium"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* 2FA BUTTON - NOT TOGGLE */}
              <div className={`rounded-2xl p-8 shadow-sm border-2 transition-all duration-200 flex flex-col items-center justify-center text-center h-full cursor-pointer hover:shadow-md hover:-translate-y-1 ${
                twoFactorEnabled 
                  ? 'border-green-400 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}>
                <div className={`text-3xl mb-4 transition-transform ${twoFactorEnabled ? 'text-green-600 scale-110' : 'text-gray-400'}`}>
                  🔐
                </div>
                <h4 className="font-bold text-gray-900 mb-2 text-lg">Two Factor Auth</h4>
                <p className={`text-sm font-semibold mb-6 ${twoFactorEnabled ? 'text-green-700' : 'text-gray-500'}`}>
                  {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                </p>
                <button
                  onClick={toggleTwoFactor}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm shadow-md transition-all duration-200 w-full"
                >
                  {twoFactorEnabled ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-8 border-t border-gray-200 flex justify-center">
              <button 
                onClick={saveChanges}
                className={`px-16 py-4 text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 text-lg ${
                  saved 
                    ? 'bg-green-600' 
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {saved ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin rounded-full"></div>
                    Saved!
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </div>

          {/* RIGHT SIDEBAR - MUCH WIDER ACTIVITY LOG */}
          <div className="xl:col-span-2 space-y-6">
            {/* Export Button Only - NO HEADING */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 sticky top-6 h-fit">
              <button 
                onClick={() => setShowExport(true)}
                className="w-full py-4 px-6 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 shadow-lg transition-all duration-200 font-semibold text-base"
              >
                Export
              </button>
            </div>

            {/* ULTRA-WIDE Activity Log - FULL WIDTH */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 flex-1 sticky top-80 h-[600px]">
              <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                Activity Log
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">LIVE</span>
              </h3>
              <div className="max-h-[480px] overflow-y-auto space-y-4 pr-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {activityLog.map((activity, index) => (
                  <div key={index} className="group flex items-start gap-4 p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl hover:shadow-md hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border border-gray-200 hover:border-blue-300 hover:-translate-y-0.5">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-2.5 flex-shrink-0 shadow-sm"></div>
                    <div className="flex-1 min-w-0 w-full">
                      <p className="text-base font-semibold text-gray-900 leading-relaxed group-hover:text-blue-800 line-clamp-2">{activity.message}</p>
                      <p className="text-sm text-gray-500 mt-2 font-mono bg-white/50 px-3 py-1 rounded-full inline-block shadow-sm">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Export Data</h3>
              <button onClick={() => setShowExport(false)} className="text-gray-500 hover:text-gray-700 text-2xl font-bold">×</button>
            </div>
            <div className="space-y-4">
              <button 
                onClick={() => exportData('csv')}
                className="w-full py-3 px-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-200"
              >
                CSV Export
              </button>
              <button 
                onClick={() => exportData('pdf')}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200"
              >
                PDF Export
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
