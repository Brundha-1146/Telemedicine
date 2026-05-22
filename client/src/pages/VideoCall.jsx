import React, {

    useEffect,
    useRef,
    useState

} from "react";

import Peer from "simple-peer";

import socket from "../socket";

import "../styles/Videocall.css";

function VideoCall() {

    /* =========================
       REFS
    ========================== */

    const myVideo =
    useRef(null);

    const userVideo =
    useRef(null);

    const connectionRef =
    useRef(null);

    /* =========================
       STATES
    ========================== */

    const [stream,
    setStream] =
    useState(null);

    const [receivingCall,
    setReceivingCall] =
    useState(false);

    const [callerSignal,
    setCallerSignal] =
    useState(null);

    const [callAccepted,
    setCallAccepted] =
    useState(false);

    const [callEnded,
    setCallEnded] =
    useState(false);

    const [callMessage,
    setCallMessage] =
    useState("");

    const [name] =
    useState("Patient");

    /* =========================
       START CAMERA
    ========================== */

    useEffect(() => {

        navigator.mediaDevices

        .getUserMedia({

            video: true,
            audio: true

        })

        .then((currentStream) => {

            setStream(currentStream);

            if (myVideo.current) {

                myVideo.current.srcObject =
                currentStream;

            }

        })

        .catch((error) => {

            console.log(error);

            alert(
                "Unable To Access Camera"
            );

        });

    }, []);

    /* =========================
       SOCKET EVENTS
    ========================== */

    useEffect(() => {

        /* Incoming Call */

        socket.on(

            "incomingCall",

            (data) => {

                setReceivingCall(true);

                setCallerSignal(
                    data.signal
                );

                setCallMessage(

                    `${data.from}
                    is Calling...`

                );

            }

        );

        /* Call Ended */

        socket.on(

            "callEnded",

            () => {

                setCallEnded(true);

                setCallAccepted(false);

                setCallMessage(
                    "Call Ended"
                );

            }

        );

        return () => {

            socket.off(
                "incomingCall"
            );

            socket.off(
                "callEnded"
            );

            socket.off(
                "callAccepted"
            );

        };

    }, []);

    /* =========================
       CALL DOCTOR
    ========================== */

    const callDoctor = () => {

        if (!stream) {

            alert(
                "Camera Not Ready"
            );

            return;

        }

        const peer =
        new Peer({

            initiator: true,

            trickle: false,

            stream: stream

        });

        /* Create Signal */

        peer.on(

            "signal",

            (data) => {

                socket.emit(

                    "callDoctor",

                    {

                        signalData: data,

                        from: name

                    }

                );

            }

        );

        /* Receive Doctor Stream */

        peer.on(

            "stream",

            (currentStream) => {

                if (userVideo.current) {

                    userVideo.current.srcObject =
                    currentStream;

                }

            }

        );

        /* Call Accepted */

        socket.on(

            "callAccepted",

            (signal) => {

                setCallAccepted(true);

                setCallMessage(
                    "Doctor Joined"
                );

                peer.signal(signal);

            }

        );

        connectionRef.current =
        peer;

    };

    /* =========================
       ANSWER CALL
    ========================== */

    const answerCall = () => {

        setCallAccepted(true);

        setCallMessage(
            "Call Connected"
        );

        const peer =
        new Peer({

            initiator: false,

            trickle: false,

            stream: stream

        });

        /* Send Signal */

        peer.on(

            "signal",

            (data) => {

                socket.emit(

                    "answerCall",

                    {

                        signal: data

                    }

                );

            }

        );

        /* Receive Stream */

        peer.on(

            "stream",

            (currentStream) => {

                if (userVideo.current) {

                    userVideo.current.srcObject =
                    currentStream;

                }

            }

        );

        peer.signal(callerSignal);

        connectionRef.current =
        peer;

    };

    /* =========================
       END CALL
    ========================== */

    const leaveCall = () => {

        setCallEnded(true);

        setCallAccepted(false);

        /* Destroy Peer */

        if (

            connectionRef.current &&

            typeof connectionRef.current.destroy
            === "function"

        ) {

            connectionRef.current.destroy();

        }

        /* Stop Camera */

        if (stream) {

            stream.getTracks()

            .forEach(track =>
                track.stop()
            );

        }

        /* Notify Server */

        socket.emit("endCall");

        setCallMessage(
            "Call Ended"
        );

        setTimeout(() => {

            window.location.reload();

        }, 1000);

    };

    /* =========================
       JSX
    ========================== */

    return (

        <div className="video-page">

            <h1>
                Real-Time Video Consultation
            </h1>

            <h3>
                {callMessage}
            </h3>

            {/* =========================
               VIDEO SECTION
            ========================== */}

            <div className="video-container">

                {/* MY VIDEO */}

                <div className="video-box">

                    <h3>
                        Your Camera
                    </h3>

                    <video
                        playsInline
                        muted
                        ref={myVideo}
                        autoPlay
                        className="video-screen"
                    />

                </div>

                {/* OTHER VIDEO */}

                <div className="video-box">

                    <h3>
                        Doctor / Patient
                    </h3>

                    {

                        callAccepted &&
                        !callEnded ? (

                            <video
                                playsInline
                                ref={userVideo}
                                autoPlay
                                className="video-screen"
                            />

                        ) : (

                            <div className="waiting">

                                Waiting For Connection...

                            </div>

                        )

                    }

                </div>

            </div>

            {/* =========================
               BUTTONS
            ========================== */}

            <div className="controls">

                {/* CALL */}

                <button
                    className="call-btn"
                    onClick={callDoctor}
                >

                    Call Doctor

                </button>

                {/* ANSWER */}

                {

                    receivingCall &&
                    !callAccepted && (

                        <button
                            className="answer-btn"
                            onClick={answerCall}
                        >

                            Answer Call

                        </button>

                    )

                }

                {/* END */}

                <button
                    className="end-btn"
                    onClick={leaveCall}
                >

                    End Call

                </button>

            </div>

        </div>

    );

}

export default VideoCall;