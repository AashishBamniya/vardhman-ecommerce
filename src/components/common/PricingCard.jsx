import React from 'react';

const PricingCard = ({ planData, isYearlyBilling }) => {
  const { name, tagline, monthlyPrice, yearlyPrice, features, buttonText, popular } = planData;
  const displayPrice = isYearlyBilling ? yearlyPrice : monthlyPrice;
  const billingPeriod = isYearlyBilling ? '/month (billed yearly)' : '/month';

  return (
    <div className={`relative border rounded-xl sm:rounded-2xl p-4 sm:p-6 ${popular ? 'border-blue-500 shadow-lg sm:shadow-xl' : 'border-gray-200'}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-600 text-white px-3 py-1 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">{name}</h3>
      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{tagline}</p>

      <div className="mb-4 sm:mb-6">
        <span className="text-2xl sm:text-3xl md:text-4xl font-bold">${displayPrice}</span>
        <span className="text-gray-500 text-sm sm:text-base ml-1">{billingPeriod}</span>
      </div>

      <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm sm:text-base">{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base ${popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
        {buttonText}
      </button>
    </div>
  );
};

export default PricingCard;