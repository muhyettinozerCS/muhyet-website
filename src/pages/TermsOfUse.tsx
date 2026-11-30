import React from "react";
import Seo from "../components/Seo";

export default function TermsOfUse() {
    return (
        <div className="prose prose-zinc mx-auto max-w-3xl px-5 pb-24 pt-16 sm:px-8 prose-headings:tracking-tight prose-a:text-accent-600">
            <Seo
                title="Terms of Use | HammurBey Denetim"
                description="Terms of use for the HammurBey Denetim application."
                path="/terms-of-use-hamurbeydenetim"
            />
            <h1>Terms of Use</h1>
            <p>
                By using the HammurBeyDenetim application, you agree to use it solely for
                internal inspection purposes provided by Quality Assurance.
            </p>
            <p>
                Any misuse or unauthorized access to application data is strictly prohibited.
            </p>
        </div>
    );
}
