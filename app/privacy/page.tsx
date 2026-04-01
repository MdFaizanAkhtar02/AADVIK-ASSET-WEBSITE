import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Aadvik Asset Distribution Pvt Ltd",
  description:
    "Privacy Policy for Aadvik Asset Distribution Pvt Ltd and OPTIMITY application. Learn how we collect, use, and protect your personal information.",
}

export default function PrivacyPolicyPage() {
  return (
    <main className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-4 text-balance">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-12">
          Last updated: February 2026
        </p>

        <div className="space-y-10 text-foreground leading-relaxed">
          {/* Privacy of Information */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Privacy of Information
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              While logging via secured log-in username and password, any personal information provided by you or any personal information collected online via Mobile Application or via web portal is important to us and the same is protected with utmost care by us.
            </p>
          </section>

          {/* Personal Information */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Personal Information
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {'"Personal Information" and "Sensitive Personal Data Information" shall mean and include all such information whereby you can be identified as a particular individual by your name, phone number, email address, house number or any additional set of information such as unique device identifiers like IMEI, MEID, IMSI, or ESN, Media Access Control ("MAC") address, and Internet Protocol ("IP") address etc. including but not limited to financial information relating to You, your credit or debit cards, pin or any information which can be termed as confidential information under applicable laws, rules and regulations, including the applicable Data Protection Laws and Sensitive Personal Data Information Rules framed thereunder.'}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Your data will be protected under applicable Data Protection Act. If you do not wish to receive any marketing communication through email or any newsletters and other communications, you can unsubscribe such services on the Email through which such communication is received to you.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The Services relating to currency and/or currency information is not for the individuals who are below the age of 18. We have taken placed certain checks while registration no minor aged (below the age of 18) individual will subscribe to such services. However, if the subscriber hides any information or provided any wrong information during the registration and his/her information is captured in our system in such cases the subscriber is entirely responsible and there will be no liability or responsibility on us with respect to any breach under the applicable laws. The protection under this section will be equally available to his/her information.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              While onboarding you we collect the KYC document for transaction for purposes. The same data is shared to Bombay Stock Exchange. Bombay Stock Exchange provide Api to you, and You can use or share Api to software vendors. We share your KYC to Bombay Stock Exchange for transaction purposes.
            </p>
          </section>

          {/* Privacy & Cookie Policy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Privacy & Cookie Policy for OPTIMITY by Aadvik Asset Distribution Pvt Ltd
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              OPTIMITY is an application developed by Aadvik Asset Distribution Pvt Ltd, an AMFI Registered Mutual Fund Distributor (ARN 304695).
            </p>
            <p className="text-muted-foreground leading-relaxed">
              To the extent legally permissible in certain jurisdictions, in other cases, we can associate cookie information (including information from cookies placed via our advertisements on third-party sites) with an identifiable individual.
            </p>
          </section>

          {/* Third-party cookies */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Do you use any cookies from third party companies?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Some cookies, web beacons and other tracking and storage technologies that we use are from third-party companies (third-party cookies) to provide us with web analytics and intelligence about our sites, which may also be used to provide measurement services and target ads.
            </p>
          </section>

          {/* Don't want cookies */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              {"What if I don't want cookies or similar tracking technologies?"}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You can adjust your preferences about cookies through our cookie setting center. If you want to remove existing cookies from your device, you can do this using your browser options. If you want to block future cookies being placed on your device, you can do so by modifying the settings at our cookie setting center. Nevertheless, please consider that deleting and blocking cookies may have an impact on your user experience.
            </p>
          </section>

          {/* Types of cookies */}
          <section className="space-y-6">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              What types of cookies does the site use?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The cookies used on OPTIMITY have been categorized as per the descriptions below. However, it is important to note that not all cookies may be used in all jurisdictions or websites.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: "Strictly Necessary Cookies",
                  description:
                    "These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in, or filling in forms. You can set your browser to block or alert you about these cookies, but some parts of the site will not work. These cookies do not store any personally identifiable information.",
                },
                {
                  title: "Performance Cookies",
                  description:
                    "These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous. If you do not allow these cookies we will not know when you have visited our site and will not be able to monitor its performance.",
                },
                {
                  title: "Functionality Cookies",
                  description:
                    "These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by a third-party provider whose services we have added to our pages. If you don't allow these cookies, some services may not function properly.",
                },
                {
                  title: "Targeting Cookies",
                  description:
                    "Targeting cookies may be set through our site by our advertising partners. They can be used by these third parties to build a profile of your interests based on the browsing information they collect from you, which includes uniquely identifying your browser and terminal equipment. If you do not allow these cookies, you will still see basic advertising on your browser that is generic and not based on your interests.",
                },
                {
                  title: "Social Media Cookies",
                  description:
                    "These cookies are set by a range of social media services that we have added to the site to enable you to share our content with your friends and networks. They can track your browser across other sites and build up a profile of your interests. This may impact the content and messages you see on other websites you visit. If you do not allow these cookies, you may not be able to use or see these sharing tools.",
                },
              ].map((cookie) => (
                <div key={cookie.title} className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {cookie.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {cookie.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Data Retention */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Data Retention and Deletion
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We keep the data of Clients who are active in our system. The data of clients are deleted after the expiry of 3 months from the date of end of their subscription.
            </p>
          </section>

          {/* Contact */}
          <section className="space-y-4">
            <h2 className="text-2xl font-sans font-semibold text-foreground">
              Contact Us
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions now or during your visit, please contact us at:
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Email:{" "}
              <a
                href="mailto:reachus@aadvikasset.com"
                className="text-primary hover:underline transition-colors duration-300"
              >
                reachus@aadvikasset.com
              </a>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              You can adjust your cookie settings at any time from our cookie setting center.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
