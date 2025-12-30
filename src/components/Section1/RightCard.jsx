import React from "react";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 overflow-hidden relative rounded-4xl">
      <img className="h-full w-full object-cover" src={props.img} />

      <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center">
          {props.step}
        </h2>

        <div>
          <p className="text-lg leading-normal text-white mb-10">
            {props.description}
          </p>

          <div className="flex justify-between">
            <button className="bg-blue-600 text-white font-medium px-8 py-2 rounded-full">
              {props.actionText}
            </button>

            {props.showArrow && (
              <button className="bg-blue-600 text-white font-medium px-4 py-2 rounded-full">
                <svg
                  className="translate-y-1"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 26 26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCard;
