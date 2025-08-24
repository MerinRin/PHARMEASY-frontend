import React from 'react'

function AdminDashboard() {
    return (
        <>
            <div className="container d-flex flex-column align-items-center justify-content-center text-center mt-5" style={{ minHeight: "40vh" }}>
                <h1>
                    Welcome <span style={{ color: "var(--green)" }}>Admin</span>,
                </h1>
                <p>What would you like to do today?</p>
                <div className="row w-100 mt-4">
                    <div className="col-4"></div>
                    <div className="col-12 col-md-2 mb-3">
                        <button
                            style={{ backgroundColor: "var(--green)" }}
                            className="btn w-100 text-white">
                            View All Medicines
                        </button>
                    </div>
                    
                    <div className="col-12 col-md-2 mb-3">
                        <button
                            style={{ backgroundColor: "var(--green)" }}
                            className="btn w-100 text-white">
                            Manage Bills
                        </button>
                    </div>
                    <div className="col-4"></div>
                </div>
            </div>
        </>
    )
}

export default AdminDashboard
