"use client";

import {
  Code,
  FolderAdd,
  GalleryAdd,
  I3Dcube,
  MessageAdd1,
  SearchNormal1,
} from "iconsax-reactjs";
import Conversations from "./Conversations";

const iconSize = 23;
const options = [
  {
    icon: <GalleryAdd size={iconSize} />,
    label: "تولید تصویر",
  },
  {
    icon: <I3Dcube size={iconSize} />,
    label: "دستیار‌ها",
  },
  {
    icon: <Code size={iconSize} />,
    label: "برنامه‌نویسی",
  },
  {
    icon: <FolderAdd size={iconSize} />,
    label: "پروژه جدید",
  },
];

function SidePannel() {
  return (
    <aside className="flex w-1/5 flex-col gap-3 bg-neutral-900 px-4 py-5">
      <div className="mb-3 flex justify-between">
        <div className="flex justify-between">
          <SearchNormal1 size={20} />
        </div>

        <div className="flex items-center justify-between gap-1.5">
          <span className="text-center text-sm font-semibold text-neutral-300">
            گفت‌وگوی جدید
          </span>
          <MessageAdd1 size={25} />
        </div>
      </div>

      <ul className="mb-4 flex flex-col justify-between">
        {options.map((opt) => (
          <li
            className="flex items-center justify-start gap-1.5 rounded-lg px-3 py-2.5 text-neutral-200 hover:bg-neutral-800"
            key={opt.label}
          >
            {opt.icon}
            <span className="text-center text-sm font-normal">{opt.label}</span>
          </li>
        ))}
      </ul>

      <div className="flex w-full flex-col gap-3">
        <h3 className="font-bold text-neutral-100">گفت‌و‌گو‌ها</h3>

        <div className="flex flex-col gap-6">
          <Conversations
            label="امروز"
            conversations={[
              {
                id: 1,
                text: "چگونه تایپ‌اسکریپت را نصب کنیم",
                date: new Date(),
              },
              { id: 2, text: "تغییر میرور مخزن های لینوکس", date: new Date() },
              { id: 3, text: "برش ۵۰ کاراکتر اول رشته", date: new Date() },
            ]}
          />
          <Conversations
            label="هفته گذشته"
            conversations={[
              {
                id: 1,
                text: "چگونه تایپ‌اسکریپت را نصب کنیم",
                date: new Date(),
              },
              { id: 2, text: "تغییر میرور مخزن های لینوکس", date: new Date() },
            ]}
          />
        </div>
      </div>
    </aside>
  );
}

export default SidePannel;
