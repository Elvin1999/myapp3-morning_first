import React from 'react'

export default function Toolbar({
    onChangeStatus, onPlayMovie, onUploadImage
}) {
    return (
        <div>
            <h1>Toolbar</h1>
            <button onClick={onPlayMovie}>Play Movies</button>
            <button onClick={onUploadImage}>Upload Image</button>
            <button onClick={() => {
                onChangeStatus("This is new status");
            }}>
                Change Status
            </button>
        </div>
    )
}
