import LegalPage from '../components/LegalPage'
import AnimatedButton from '../components/AnimatedButton'

export default function CookieSettings() {
  return (
    <LegalPage 
      title="Cookie Settings" 
      content={
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Manage Your Preferences</h2>
            <p>We use cookies to optimize site functionality and give you the best possible experience. Below you can manage your preferences for the categories of cookies used on this website.</p>
          </section>
          
          <div className="space-y-6 mt-8">
            {/* Essential Cookies */}
            <div className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Essential Cookies</h3>
                <span className="text-xs font-bold text-pw-primary uppercase tracking-wider bg-pw-primary/10 px-3 py-1 rounded-full">Always Active</span>
              </div>
              <p className="text-sm text-pw-text-muted">These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms.</p>
            </div>

            {/* Analytics Cookies */}
            <div className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Performance & Analytics</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pw-primary"></div>
                </label>
              </div>
              <p className="text-sm text-pw-text-muted">These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.</p>
            </div>

            {/* Marketing Cookies */}
            <div className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Marketing & Targeting</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pw-primary"></div>
                </label>
              </div>
              <p className="text-sm text-pw-text-muted">These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites.</p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <AnimatedButton onClick={() => alert('Preferences Saved')}>Save Preferences</AnimatedButton>
          </div>
        </div>
      }
    />
  )
}


