import React from "react";

export default function CourseGrid({ courses, onSelectCategory }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
      {courses.map((course) => (
        <div
          key={course.id}
          className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow"
        >
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]"
          />

          <div className="flex flex-col gap-1 md:gap-[2px]">
            <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial">
              {course.title}
            </h3>
            <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial">
              {course.description}
            </p>
          </div>

          <div className="flex gap-2 md:gap-[10px] items-center">
            <img
              src={course.avatar}
              alt={`${course.instructor} avatar`}
              className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover"
            />
            <div className="flex flex-col flex-1">
              <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial">
                {course.instructor}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial">
                  {course.role}
                </span>
                <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial">
                  di
                </span>
                <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial">
                  {course.company}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => {
                    if (i < Math.floor(course.rating)) {
                      return <img key={i} src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />;
                    } else if (i < course.rating) {
                      return <img key={i} src="/images/img_star_black_900.svg" alt="half-star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />;
                    } else {
                      return <img key={i} src="/images/img_star_gray_800.svg" alt="empty-star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />;
                    }
                  })}
                </div>
              </div>
              <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial">
                {course.rating} ({course.reviewCount})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial">
                {course.price}
              </span>
              <button
                className="px-3 md:px-4 py-1.5 md:py-2 rounded-[8px] bg-[#8f3cff] text-white text-xs md:text-[14px] font-bold hover:bg-[#6c2bbd] transition-colors"
                onClick={() => {
                  if (typeof onSelectCategory === 'function') {
                    onSelectCategory(course.category);
                  }
                  const section = document.getElementById('19:1917');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Lihat Kursus
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
