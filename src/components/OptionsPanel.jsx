function OptionsPanel() {
    return (
        <div className="accordion accordion-flush" id="optionsPanel">
            <div className="accordion-item">
                <h2 className="accordion-header">
                    <button
                    className="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFilters"
                    >
                        Filters
                    </button>
                </h2>
                <div id="collapseFilters" className="accordion-collapse collapse show">
                    <div className="accordion-body card pb-2" style={{ border: "none" }}>
                        <div className="form-check">
                            <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="checkboxIdle"
                            defaultChecked=""
                            />
                            <label className="form-check-label" htmlFor="checkboxIdle">
                            Idle
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="checkboxDelivering"
                            defaultChecked=""
                            />
                            <label className="form-check-label" htmlFor="checkboxDelivering">
                            Delivering
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="checkboxMaint"
                            defaultChecked=""
                            />
                            <label className="form-check-label" htmlFor="checkboxMaint">
                            Maintenance
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="checkboxError"
                            defaultChecked=""
                            />
                            <label className="form-check-label" htmlFor="checkboxError">
                            Error
                            </label>
                        </div>
                        <a className="navbar-btn mx-auto my-1" href="">
                            Filter
                        </a>
                    </div>
                </div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header">
                <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOptions"
                >
                Options
                </button>
                </h2>
                <div id="collapseOptions" className="accordion-collapse collapse">
                    <div className="accordion-body">Return car</div>
                </div>
            </div>
        </div>

    );
}
export default OptionsPanel;