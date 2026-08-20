import React from "react";

function Loader() {
  return (
    <div
      className="
        min-h-screen
        w-full
        flex
        items-center
        justify-center
        px-4
        bg-white
      "
    >

      <div className="flex flex-col items-center justify-center">

        {/* LOADER */}

        <div
          className="
            w-10
            h-10
            sm:w-12
            sm:h-12
            md:w-14
            md:h-14
            lg:w-16
            lg:h-16
            border-4
            sm:border-4
            border-gray-300
            border-t-yellow-400
            rounded-full
            animate-spin
          "
        />

        {/* LOADING TEXT */}

        <p
          className="
            mt-4
            text-gray-500
            text-sm
            sm:text-base
            font-medium
          "
        >
          Loading...
        </p>

      </div>

    </div>
  );
}

export default Loader;