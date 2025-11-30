import { useState , useCallback , useEffect , useRef} from 'react'

import './App.css'

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('theme') || 'dark';
  });
  const [length, setLength] = useState(16)
  const [number, setNumber] = useState(false)
  const [symbol, setSymbol] = useState(false)
  const [password , setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null);

  const Passwordgenerator = useCallback(() => {
    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number){
      str +="0123456789"
    }
    if(symbol){
      str +="!@#$%^&*()_+{}|:<>?-=[];',./`~"
    }
    for(let i =0; i< length;i++){
      let char = Math.floor(Math.random()*str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)

  } ,[length, number, symbol,setPassword])
  
  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999); 
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(() =>{
    Passwordgenerator()
  } ,[length, number, symbol, Passwordgenerator])

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-50' : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 text-slate-900'}`}>
      <div className="w-full max-w-xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="text-left">
            <p className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] shadow-sm ${isDark ? 'border-slate-700 bg-slate-900/60 text-slate-400' : 'border-slate-200 bg-white/80 text-slate-500'}`}>
              <span className={`h-1.5 w-1.5 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.9)] ${isDark ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
              Secure Password Studio
            </p>
            <h1 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
            Generate strong passwords
            </h1>
            <p className={`mt-2 text-sm md:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Tune the length, add numbers and symbols, then copy in one click.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
            className={`relative inline-flex h-9 w-16 items-center rounded-full border px-1 transition-all duration-200 ${isDark ? 'border-slate-700 bg-slate-900/80' : 'border-slate-300 bg-slate-100'}`}
            aria-label="Toggle theme"
          >
            <span className={`absolute inset-y-1 w-7 rounded-full shadow-sm transition-transform duration-200 ${isDark ? 'translate-x-7 bg-slate-800' : 'translate-x-0 bg-white'}`} />
            <span className="relative flex w-full items-center justify-between px-1 text-[0.7rem] font-medium">
              <span className={isDark ? 'text-slate-500' : 'text-amber-500'}>☀</span>
              <span className={isDark ? 'text-sky-400' : 'text-slate-500'}>🌙</span>
            </span>
          </button>
        </div>

        <div className={`relative rounded-2xl border p-5 md:p-6 backdrop-blur shadow-[0_18px_45px_rgba(15,23,42,0.35)] ${isDark ? 'border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-900/90' : 'border-slate-200/80 bg-gradient-to-br from-white via-slate-50 to-slate-100'}`}>
          <div className="pointer-events-none absolute inset-x-8 -top-6 flex justify-between opacity-60">
            <div className={`h-24 w-24 rounded-full blur-3xl ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-400/15'}`} />
            <div className={`h-24 w-24 rounded-full blur-3xl ${isDark ? 'bg-sky-500/10' : 'bg-sky-400/15'}`} />
          </div>

          <div className="relative">
            <label className={`mb-2 block text-xs font-semibold uppercase tracking-[0.2em] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Generated password
            </label>
            <div className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 shadow-inner ${isDark ? 'border-slate-700/80 bg-slate-900/80' : 'border-slate-200 bg-white/90'}`}>
              <input
                type="text"
                value={password}
                className={`flex-1 bg-transparent text-[0.95rem] md:text-sm lg:text-base font-mono tracking-wider outline-none ${isDark ? 'text-emerald-200 placeholder:text-slate-500' : 'text-emerald-700 placeholder:text-slate-400'}`}
                placeholder="Click Generate to create a password"
                readOnly
                ref={passwordRef}
              />
              <button
                onClick={copyPasswordToClipboard}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium shadow active:scale-[0.98] transition-transform duration-100 ${isDark ? 'bg-slate-800 text-slate-100 hover:bg-slate-700 hover:text-white' : 'bg-slate-900 text-slate-50 hover:bg-slate-800'}`}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-[2px] bg-emerald-400" />
                Copy
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <div className={`flex items-center justify-between text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <span>Length</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] text-emerald-300 ${isDark ? 'bg-slate-800/80' : 'bg-emerald-100'}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {length} characters
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={40}
                value={length}
                className={`mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-emerald-500 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-400 [&::-webkit-slider-thumb]:shadow-[0_0_0_4px_rgba(16,185,129,0.25)] ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}
                onChange={(e)=>{setLength(parseInt(e.target.value,10))}}
              />
              <p className={`mt-1.5 text-[0.7rem] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                Tip: 16–24 characters is ideal for most accounts.
              </p>
            </div>

            <div className={`space-y-2.5 text-xs ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
              <label className={`flex items-center justify-between rounded-lg border px-3 py-2.5 transition-colors ${isDark ? 'border-slate-800 bg-slate-900/80 hover:border-emerald-500/60' : 'border-slate-200 bg-white hover:border-emerald-400/70'}`}>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={number}
                    onChange={()=>{
                      setNumber((prev)=> !prev);
                    }}
                    className={`h-4 w-4 rounded border-slate-400 text-emerald-500 focus:ring-emerald-500/70 ${isDark ? 'bg-slate-900' : 'bg-white'}`}
                  />
                  <span className="font-medium">Include numbers</span>
                </div>
                <span className="text-[0.65rem] text-slate-500">0–9</span>
              </label>

              <label className={`flex items-center justify-between rounded-lg border px-3 py-2.5 transition-colors ${isDark ? 'border-slate-800 bg-slate-900/80 hover:border-sky-500/60' : 'border-slate-200 bg-white hover:border-sky-400/70'}`}>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={symbol}
                    onChange={()=>{
                      setSymbol((prev)=> !prev);
                    }}
                    className={`h-4 w-4 rounded border-slate-400 text-sky-500 focus:ring-sky-500/70 ${isDark ? 'bg-slate-900' : 'bg-white'}`}
                  />
                  <span className="font-medium">Include symbols</span>
                </div>
                <span className="text-[0.65rem] text-slate-500">! @ # $ %</span>
              </label>
            </div>
          </div>

          <div className={`mt-6 flex flex-col items-start justify-between gap-3 border-t pt-4 text-xs md:flex-row md:items-center ${isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
            <div className="flex items-center gap-2 text-[0.7rem]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/70 bg-emerald-500/10 text-[0.65rem] text-emerald-300 shadow-[0_0_0_1px_rgba(16,185,129,0.2)]">
                i
              </span>
              <span>
                Your password is generated locally in your browser.
              </span>
            </div>

            <button
              onClick={Passwordgenerator}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-400 px-4 py-1.5 text-[0.75rem] font-semibold text-slate-900 shadow-lg shadow-emerald-500/40 hover:shadow-emerald-400/60 active:scale-[0.97] transition-all duration-150"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-900" />
              Generate new password
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
     
export default App
