

function OptionsPanel() {

    const filterIdle = (e) => {
        const vehiclesToFilter = document.getElementsByClassName("idle");
        for (let i = 0; i < vehiclesToFilter.length; i++) {
            vehiclesToFilter[i].parentElement.classList.toggle('d-none');
        }
    }
    const filterOTW = (e) => {
        const vehiclesToFilter = document.getElementsByClassName("otw");
        for (let i = 0; i < vehiclesToFilter.length; i++) {
            vehiclesToFilter[i].parentElement.classList.toggle('d-none');
        }
    }
    const filterDeliv = (e) => {
        const vehiclesToFilter = document.getElementsByClassName("deliv");
        for (let i = 0; i < vehiclesToFilter.length; i++) {
            vehiclesToFilter[i].parentElement.classList.toggle('d-none');
        }
    }
    const filterMaint = (e) => {
        const vehiclesToFilter = document.getElementsByClassName("maint");
        for (let i = 0; i < vehiclesToFilter.length; i++) {
            vehiclesToFilter[i].parentElement.classList.toggle('d-none');
        }
    }
    const filterError = (e) => {
        const vehiclesToFilter = document.getElementsByClassName("error");
        for (let i = 0; i < vehiclesToFilter.length; i++) {
            vehiclesToFilter[i].parentElement.classList.toggle('d-none');
        }
    }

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
                            defaultChecked="checked"
                            onChange={filterIdle}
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
                            id="checkboxOTW"
                            defaultChecked="checked"
                            onChange={filterOTW}
                            />
                            <label className="form-check-label" htmlFor="checkboxOTW">
                            On The Way
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="checkboxDelivering"
                            defaultChecked="checked"
                            onChange={filterDeliv}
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
                            defaultChecked="checked"
                            onChange={filterMaint}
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
                            defaultChecked="checked"
                            onChange={filterError}
                            />
                            <label className="form-check-label" htmlFor="checkboxError">
                            Error
                            </label>
                        </div>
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