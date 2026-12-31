import "./GuideBookingPage.css";
import guidePhoto from "../../assets/guide-photo.png";
import chevronIcon from "../../assets/booking-icons/chevron-icon.svg";
import dateIcon from "../../assets/booking-icons/date-icon.svg";
import participantsIcon from "../../assets/booking-icons/participants-icon.svg";
import durationIcon from "../../assets/booking-icons/duration-icon.svg";
import { RatingStars } from "../RatingStars/RatingStars";
import { DurationSelector } from "../DurationSelector/DurationSelector";
import { useState, useRef } from "react";
import { DateSelector } from "../DateSelector/DateSelector";
import { ParticipantSelector } from "../ParticipantSelector/ParticipantSelector";
import { BookingModalFooter } from "./BookingModalFooter/BookingModalFooter";
import type { GuestHandlerParams } from "../ParticipantSelector/ParticipantSelector";

export function GuideBookingPage() {

    type PopUpOpenProp = "date" | "duration" | "participants" | "";

    // Tracks which booking popup is currently open.
    const [activePopUp, setActivePopUp] = useState<PopUpOpenProp>("");

    // Date selection (temporary until confirmed).
    const [selected, setSelected] = useState<Date>();

    // Duration selection (temporary until confirmed).
    const [selectedDuration, setSelectedDuration] = useState<number>(0);
    const durationTotal = `${selectedDuration} ${selectedDuration === 1 ? "hour" : "hours"}`;

    const handleDuration = (item: number) => {
        setSelectedDuration((prev) => item === prev ? 0 : item);
    };

    // Participants selection (temporary until confirmed).
    const [guests, setGuests] = useState<Record<string, number>>({
        adults: 0,
        children: 0
    });

    const selectedAdults = guests.adults > 0
        ? "participant-selector__counter-text--selected"
        : "";

    const selectedChildren = guests.children > 0
        ? "participant-selector__counter-text--selected"
        : "";

    let selectorTotal = `${guests.adults + guests.children} ${guests.children + guests.adults === 1 ? "guest" : "guests"}`;

    const handleGuests = ({ guest, oper }: GuestHandlerParams) => {
        setGuests((prev) => {
            const totalGuests = prev.adults + prev.children;

            if (oper === "plus" && totalGuests < 6) {
                return {
                    ...prev,
                    [guest]: prev[guest] + 1
                };
            }

            if (oper === "minus" && prev[guest] > 0) {
                return {
                    ...prev,
                    [guest]: prev[guest] - 1
                };
            }

            return prev;
        });
    };

    // Stores the confirmed values displayed in the booking buttons.
    type ButtonBookingText = {
        date: string | undefined;
        duration: string;
        participants: string;
    };

    const [bookingBtnText, setBookingBtnText] = useState<ButtonBookingText>({
        date: selected?.toLocaleDateString() ?? "Date",
        duration: durationTotal,
        participants: selectorTotal
    });

    // Refs keep the last confirmed selections without triggering re-renders.
    // They are updated only when the user confirms a selection.
    const selectionDate = useRef<Date | undefined>(undefined);
    const selectionDuration = useRef<number>(0);
    const selectionParticipants = useRef<Record<string, number>>({
        adults: 0,
        children: 0
    });

    const handleClosePopUp = () => {
        setActivePopUp("");
    };

    const handleBookingPopUp = (popUp: PopUpOpenProp) => {
        setActivePopUp(popUp);
    };

    // Cancel discards temporary changes and restores the last confirmed values.
    const handleCancelBtn = (popUp: PopUpOpenProp) => {
        if (popUp === "date") {
            setSelected(selectionDate.current);

            setBookingBtnText({
                ...bookingBtnText,
                date: selectionDate.current?.toLocaleDateString() ?? "Date"
            });

            handleClosePopUp();
        }

        if (popUp === "duration") {
            setSelectedDuration(selectionDuration.current);

            setBookingBtnText({
                ...bookingBtnText,
                duration: `${selectionDuration.current} ${selectionDuration.current === 1 ? "hour" : "hours"}`
            });

            handleClosePopUp();
        };

        if (popUp === "participants") {
            setGuests(selectionParticipants.current);

            setBookingBtnText({
                ...bookingBtnText,
                participants: `${selectionParticipants.current.adults + selectionParticipants.current.children} ${(selectionParticipants.current.adults + selectionParticipants.current.children) === 1 ? "guest" : "guests"}`
            });

            handleClosePopUp();
        }
    };

    // Confirm saves the current selections as the new confirmed values.
    const handleDoneBtn = (popUp: PopUpOpenProp) => {

        // A date must be selected before it can be confirmed.
        if (popUp === "date" && selected) {
            selectionDate.current = selected;

            setBookingBtnText({
                ...bookingBtnText,
                date: selected.toLocaleDateString()
            });

            handleClosePopUp();
        }

        // A non-zero duration is required before confirmation.
        if (popUp === "duration" && selectedDuration) {
            selectionDuration.current = selectedDuration;

            console.log("done" + selectionDuration.current);

            setBookingBtnText({
                ...bookingBtnText,
                duration: durationTotal
            });

            handleClosePopUp();
        };

        // At least one guest is required before confirmation.
        if (popUp === "participants" && (guests.children + guests.adults)) {
            selectionParticipants.current = guests;

            setBookingBtnText({
                ...bookingBtnText,
                participants: selectorTotal
            });

            handleClosePopUp();
        }
    };

    return (

        <section className="booking-page">
            <div className="booking-page__container">

                <div className={`booking-page__date-modal ${activePopUp === "date" ? "booking-page__date-modal--visible" : ""}`}>
                    <DateSelector selected={selected} setSelected={setSelected} navLayout="around" />
                    <BookingModalFooter
                        disabled={!selected ? true : false}
                        onCancel={() => handleCancelBtn("date")}
                        onDone={() => handleDoneBtn("date")}
                    />
                </div>

                <div className={`booking-page__duration-modal ${activePopUp === "duration" ? "booking-page__duration-modal--visible" : ""}`}>
                    <h2 className="bookin-page__duration-modal-text">{durationTotal}</h2>

                    <DurationSelector
                        handleDuration={handleDuration}
                        selectedDuration={selectedDuration}
                    />

                    <BookingModalFooter
                        disabled={!selectedDuration ? true : false}
                        onCancel={() => handleCancelBtn("duration")}
                        onDone={() => handleDoneBtn("duration")}
                        hint={"Maximum duration: 9 hours."}
                    />
                </div>

                <div className={`booking-page__participant-modal ${activePopUp === "participants" ? "booking-page__participant-modal--visible" : ""}`}>
                    <ParticipantSelector
                        selectorTotal={selectorTotal}
                        selectedAdults={selectedAdults}
                        selectedChildren={selectedChildren}
                        guests={guests}
                        handleGuests={handleGuests}
                    />

                    <BookingModalFooter
                        disabled={!(guests.children + guests.adults) ? true : false}
                        onCancel={() => handleCancelBtn("participants")}
                        onDone={() => handleDoneBtn("participants")}
                        hint={"Up to 6 guests per tour."}
                    />
                </div>

                <div className="booking-page__header">
                    <div className="booking-page__guide-profile">
                        <img src={guidePhoto} alt="Nancy" className="booking-page__img" />

                        <div className="booking-page__rate">
                            <p className="booking-page__info">Tour Provided by Nancy</p>

                            <div className="booking-page__price-info">
                                <p className="booking-page__price">$40/</p>
                                <p className="booking-page__price-unit">hour</p>
                            </div>
                        </div>
                    </div>

                    <div className="booking-page__review">
                        <p className="booking-page__review-text">(4) 24 Reviews</p>
                        <RatingStars rating={4} size={26} className="booking-page__rating-stars" />
                    </div>
                </div>

                <div className="booking-page__btns">
                    <button onClick={() => handleBookingPopUp("date")} className="booking-page__date-button">
                        <img src={dateIcon} alt="" className="booking-page__date-icon" />
                        <span className="booking-page__date-text">{bookingBtnText.date} </span>
                        <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                    </button>

                    <button onClick={() => handleBookingPopUp("duration")} className="booking-page__duration-button">
                        <img src={durationIcon} alt="" className="booking-page__duration-icon" />
                        <span className="booking-page__duration-text">
                            {bookingBtnText.duration === "0 hours" ? "Duration" : bookingBtnText.duration}
                        </span>
                        <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                    </button>

                    <button onClick={() => handleBookingPopUp("participants")} className="booking-page__participants-button">
                        <img src={participantsIcon} alt="" className="booking-page__participants-icon" />
                        <span className="booking-page__participants-text">
                            {bookingBtnText.participants === "0 guests" ? "Participants" : bookingBtnText.participants}
                        </span>
                        <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                    </button>
                </div>

                {/* Proceed only when all three booking selections are valid. */}
                <button
                    disabled={!(selected && selectedDuration && (guests.children + guests.adults))}
                    className={`booking-page__submit-btn ${!(selected && selectedDuration && (guests.children + guests.adults)) ? "booking-page__submit-btn--disabled" : ""}`}
                >
                    Proceed to Payment
                </button>

            </div>
        </section>
    );
}