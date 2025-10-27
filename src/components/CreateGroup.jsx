// create group and group description page for the flashcard app

import React from "react";
import FieldInput from "./ui/input/FieldInput";
import { Field } from "formik";
import { AiFillFileImage } from "react-icons/ai";
import Button from "./ui/button/Button";

const CreateGroup = ({ values, setFieldValue }) => {
  return (
    <div className="bg-gray-100 shadow-md md:p-10 p-5 rounded-md sm:p-5 border border-gray-300">
      {/* Group Name and Image Upload Section */}
      <div className="flex items-end gap-5 mb-5 sm:flex-row flex-col flex-wrap">
        {/* Enter group input */}
        <FieldInput
          name={`groups.group`}
          id={"group"}
          htmlFor={"group"}
          label={"Create Group"}
          placeholder={"Group Name"}
        />

        {/* Button for uploading Group image */}
        <div>
          <Button
            type={"button"}
            btnclass={
              "border-2 border-gray-400 text-gray-700 hover:bg-gray-200 rounded-md min-w-max font-semibold text-lg px-6 py-2 transition"
            }
            text={
              <>
                <label
                  htmlFor="profile"
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <AiFillFileImage className="text-blue-700 text-xl" />
                  {values.groups.Profile ? "Change" : "Upload"} Image
                  <Field
                    type="file"
                    id="profile"
                    name={`groups.profile`}
                    hidden
                    value=""
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      const reader = new FileReader();
                      reader.readAsDataURL(file);
                      reader.onload = () => {
                        setFieldValue("groups.Profile", reader.result);
                      };
                    }}
                  />
                </label>
              </>
            }
          />
        </div>

        {/* Preview and Remove Image */}
        {values.groups.Profile && (
          <div className="flex items-center gap-5">
            <img
              className="w-24 aspect-square rounded-md border border-gray-400 shadow-sm"
              src={values.groups.Profile}
              alt="group_profile"
              loading="lazy"
            />
            <Button
              type="button"
              btnclass={
                "font-semibold text-red-500 hover:text-red-600 transition mt-2"
              }
              fn={() => setFieldValue("groups.Profile", null)}
              text={"- Remove"}
              list
            />
          </div>
        )}
      </div>

      {/* Group Description */}
      <div className="flex flex-col gap-2 relative">
        <label
          htmlFor="groupDescription"
          className="font-semibold text-gray-600"
        >
          Add Description
        </label>
        <Field
          as="textarea"
          name={`groups.groupDesc`}
          id="groupDescription"
          maxLength="500"
          placeholder="Write your description here (max 500 characters)"
          className="p-3 text-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 rounded-md h-36 resize-none bg-white text-gray-700 transition"
        />
      </div>
    </div>
  );
};

export default CreateGroup;
