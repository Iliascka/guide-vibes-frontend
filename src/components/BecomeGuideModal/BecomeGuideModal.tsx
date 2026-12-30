
import { useState } from "react";
import { ModalWithForm } from "../ModalWithForm/ModalWithForm";


type BecomeGuideModalProps = {
  isOpen: boolean;
};

type FeaturedTour = {
  name: string;
  image: File | null;
  preview: string;
};

const availableLanguages = [
  "English",
  "Greek",
  "French",
  "German",
  "Spanish",
  "Italian",
  "Portuguese",
  "Chinese",
  "Japanese",
  "Arabic",
];

const availableActivities = [
  "Walking tours",
  "Food experiences",
  "Historical tours",
  "Photography",
  "Cultural experiences",
  "Nature & hiking",
  "Nightlife",
  "Shopping",
  "Museums",
  "Local experiences",
];

const initialTours: FeaturedTour[] = [
  { name: "", image: null, preview: "" },
  { name: "", image: null, preview: "" },
  { name: "", image: null, preview: "" },
];

export function BecomeGuideModal({ isOpen }: BecomeGuideModalProps) {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [isLanguagesOpen, setIsLanguagesOpen] = useState(false);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [featuredTours, setFeaturedTours] =
    useState<FeaturedTour[]>(initialTours);

//   const handleLanguageSelect = (language: string) => {
//     if (selectedLanguages.length >= 3) return;

//     setSelectedLanguages([...selectedLanguages, language]);
//     setIsLanguagesOpen(false);
//   };

//   const handleLanguageRemove = (language: string) => {
//     setSelectedLanguages(
//       selectedLanguages.filter((item) => item !== language)
//     );
//   };

//   const handleActivityToggle = (activity: string) => {
//     if (selectedActivities.includes(activity)) {
//       setSelectedActivities(
//         selectedActivities.filter((item) => item !== activity)
//       );
//     } else {
//       setSelectedActivities([...selectedActivities, activity]);
//     }
//   };

//   const handleTourNameChange = (index: number, name: string) => {
//     setFeaturedTours((prevTours) =>
//       prevTours.map((tour, i) =>
//         i === index ? { ...tour, name } : tour
//       )
//     );
//   };

//   const handleTourImageChange = (
//     index: number,
//     file: File | undefined
//   ) => {
//     if (!file) return;

//     const preview = URL.createObjectURL(file);

//     setFeaturedTours((prevTours) =>
//       prevTours.map((tour, i) =>
//         i === index ? { ...tour, image: file, preview } : tour
//       )
//     );
//   };

  return (
    <ModalWithForm
      isOpen={isOpen}
      title="Become a Guide"
      submitBtn="Create Profile"
      className="modal__submit-btn_type_become-guide"
    >
      <label className="modal__label">
        Location
        <input
          className="modal__input"
          type="text"
          name="location"
          id="guide-location"
          placeholder="Enter your city"
        />
      </label>

      <label className="modal__label">
        Languages

        <div className="modal__language-selector">
          <button
            className="modal__input"
            type="button"
            onClick={() => setIsLanguagesOpen(!isLanguagesOpen)}
          >
            {selectedLanguages.length > 0
              ? selectedLanguages.join(", ")
              : "Select languages"}
          </button>

          {isLanguagesOpen && (
            <div className="modal__language-dropdown">
              {availableLanguages
                .filter(
                  (language) => !selectedLanguages.includes(language)
                )
                .map((language) => (
                  <button
                    className="modal__language-option"
                    type="button"
                    key={language}
                    disabled={selectedLanguages.length >= 3}
                    onClick={() => handleLanguageSelect(language)}
                  >
                    {language}
                  </button>
                ))}
            </div>
          )}

          {selectedLanguages.length > 0 && (
            <div className="modal__selected-languages">
              {selectedLanguages.map((language) => (
                <button
                  className="modal__selected-language"
                  type="button"
                  key={language}
                  onClick={() => handleLanguageRemove(language)}
                >
                  {language} ×
                </button>
              ))}
            </div>
          )}
        </div>
      </label>

      <label className="modal__label">
        Short Tagline
        <input
          className="modal__input"
          type="text"
          name="tagline"
          id="guide-tagline"
          placeholder="A short introduction about yourself"
        />
      </label>

      <label className="modal__label">
        Description
        <textarea
          className="modal__input modal__textarea"
          name="description"
          id="guide-description"
          placeholder="Tell travelers about yourself and your experience"
        />
      </label>

      <label className="modal__label">
        Hourly Price (€)
        <input
          className="modal__input"
          type="number"
          name="price"
          id="guide-price"
          placeholder="Enter your hourly price"
        />
      </label>

      <div className="modal__label">
        Activities

        <div className="modal__activities">
          {availableActivities.map((activity) => (
            <button
              className={`modal__activity ${
                selectedActivities.includes(activity)
                  ? "modal__activity_selected"
                  : ""
              }`}
              type="button"
              key={activity}
              onClick={() => handleActivityToggle(activity)}
            >
              {activity}
            </button>
          ))}
        </div>
      </div>

      <div className="modal__label">
        Featured Tours

        <p className="modal__upload-description">
          Upload up to 3 photos showcasing the places and experiences
          you can offer. Don't have your own photos yet? No problem!
          You can also use photos of the locations you plan to explore
          with travelers.
        </p>

        <div className="modal__featured-tours">
          {featuredTours.map((tour, index) => (
            <div className="modal__featured-tour" key={index}>
              <label className="modal__label">
                Tour Name
                <input
                  className="modal__input"
                  type="text"
                  name={`tour-name-${index + 1}`}
                  placeholder="Enter tour name"
                  value={tour.name}
                  onChange={(evt) =>
                    handleTourNameChange(index, evt.target.value)
                  }
                />
              </label>

          
<label className="modal__label">
  Tour Photo
  <div className="modal__upload-area">
    <input
      className="modal__input modal__input_type_file"
      type="file"
      name={`tour-image-${index + 1}`}
      accept="image/*"
      onChange={(evt) =>
        handleTourImageChange(index, evt.target.files?.[0])
      }
    />
    <div className="modal__upload-text">
      Choose an image
    </div>
    <span className="modal__upload-button">Browse</span>
  </div>
</label>


              {tour.preview && (
                <img
                  className="modal__tour-preview"
                  src={tour.preview}
                  alt={`Preview of ${tour.name || "featured tour"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </ModalWithForm>
  );
}
