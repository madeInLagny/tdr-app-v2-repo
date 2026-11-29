(() => {
	const form = document.getElementById("iorCheckForm");
	if (!form) return;

	const steps = Array.from(form.querySelectorAll(".ior-step"));
	const results = document.getElementById("iorResults");
	const stepLabel = document.getElementById("stepLabel");
	const stepTitle = document.getElementById("stepTitle");
	const progressBar = document.querySelector(".ior-progress-track");
	const progressFill = document.getElementById("progressFill");
	const errorMessage = document.getElementById("formError");
	const backButton = document.getElementById("backButton");
	const nextButton = document.getElementById("nextButton");
	const shareResultButton = document.getElementById("shareResultButton");
	const shareResultError = document.getElementById("shareResultError");
	const shareStorageKey = "tdrIorSelfCheckSummary";
	const stepNames = {
		type: "Importer type",
		organization: "U.S. organization and location",
		qualification: "Ownership and U.S. real property",
		filing: "Filing and customs broker setup",
	};
	const answers = {};
	let currentStep = "type";

	const answer = (name) => {
		const input = form.querySelector(`input[name="${name}"]:checked`);
		return input ? input.value : "";
	};

	const rememberStep = () => {
		const section = steps.find((candidate) => candidate.dataset.step === currentStep);
		section.querySelectorAll("input[type=radio]").forEach((input) => {
			if (input.checked) answers[input.name] = input.value;
		});
	};

	const clearAnswers = (names) => {
		names.forEach((name) => {
			delete answers[name];
			form.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
				input.checked = false;
			});
		});
	};

	const pathForAnswers = () => {
		if (answers.importerType === "individual") return ["type", "filing"];
		const path = ["type", "organization"];
		if (answers.organizedInUs !== "no" && answers.locatedInUs !== "no") path.push("qualification");
		path.push("filing");
		return path;
	};

	const showStep = (stepName) => {
		currentStep = stepName;
		const path = pathForAnswers();
		const position = path.indexOf(stepName);
		steps.forEach((section) => {
			section.hidden = section.dataset.step !== stepName;
		});
		results.hidden = true;
		form.hidden = false;
		stepLabel.textContent = `Step ${position + 1} of ${path.length}`;
		stepTitle.textContent = stepNames[stepName];
		progressBar.setAttribute("aria-valuemax", String(path.length));
		progressBar.setAttribute("aria-valuenow", String(position + 1));
		progressFill.style.width = `${((position + 1) / path.length) * 100}%`;
		backButton.hidden = position === 0;
		nextButton.textContent = stepName === "filing" ? "See my preliminary result" : "Continue";
		errorMessage.hidden = true;
	};

	const selectedStepIsValid = () => {
		const section = steps.find((candidate) => candidate.dataset.step === currentStep);
		const groups = new Set(
			Array.from(section.querySelectorAll('input[type="radio"]'))
				.filter((input) => !input.closest("[hidden]"))
				.map((input) => input.name),
		);
		return Array.from(groups).every((name) => answer(name));
	};

	const getValueLabel = (name, value) => {
		const labels = {
			importerType: { individual: "Individual", entity: "Business / legal entity" },
			individualStatus: { yes: "Yes", no: "No" },
			organizedInUs: { yes: "Yes", no: "No" },
			locatedInUs: { yes: "Yes", no: "No" },
			ownershipTest: { yes: "Yes", no: "No", unclear: "Split or unclear — broker review needed" },
			propertyTest: { yes: "Yes", no: "No", unclear: "Unsure" },
			form7501Ior: { self: "You / your entity", other: "Another party", unknown: "Not sure / no recent entry to check" },
			importerCtpat: { yes: "Yes", no: "No", unknown: "Not sure" },
			brokerCtpat: { yes: "Yes", no: "No", unknown: "Not sure / no broker" },
		};
		return labels[name][value] || "Not provided";
	};

	const determineResult = () => {
		const splitOwnership = answers.ownershipTest === "unclear";
		let status;
		let description;
		let needsReview = splitOwnership;

		if (answers.importerType === "individual") {
			status = answers.individualStatus === "yes" ? "us" : "foreign";
			description = status === "us"
				? "Your answers suggest you are likely a U.S. IOR because the individual importer is a U.S. citizen or LPR."
				: "Your answers suggest you are likely a Foreign IOR because the individual importer is not a U.S. citizen or LPR.";
		} else if (answers.organizedInUs !== "yes" || answers.locatedInUs !== "yes") {
			status = "foreign";
			description = "Your answers suggest you are likely a Foreign IOR because the entity is not both organized under U.S. law and physically located in the United States.";
		} else if (answers.ownershipTest === "yes" || answers.propertyTest === "yes") {
			status = "us";
			description = "Your answers suggest you are likely a U.S. IOR because at least one of the ownership or U.S. real property tests was met.";
		} else if (answers.ownershipTest === "no" && answers.propertyTest === "no") {
			status = "foreign";
			description = "Your answers suggest you are likely a Foreign IOR because neither the ownership nor the U.S. real property test was met.";
		} else {
			status = "review";
			needsReview = true;
			description = "Your answers do not establish whether either qualification test is met. Ask a licensed customs broker to review the ownership and property facts.";
		}

		if (splitOwnership) {
			description += " The ownership answer is split or unclear; ask your broker to confirm how the rule applies to your ownership structure.";
		}

		return { status, description, needsReview };
	};

	const buildSummary = (result) => {
		const title = document.getElementById("resultTitle");
		const description = document.getElementById("resultDescription");
		const action = document.getElementById("resultAction");
		const summary = document.getElementById("answerSummary");
		const cta = document.getElementById("resultCta");
		const titles = {
			us: "Likely U.S. IOR",
			foreign: "Likely Foreign IOR",
			review: "Unable to assess — broker review recommended",
		};
		title.textContent = result.needsReview && result.status === "us"
			? "Likely U.S. IOR — broker review recommended"
			: titles[result.status];
		description.textContent = result.description;

		const importerCtpat = answers.importerCtpat === "yes";
		const brokerCtpat = answers.brokerCtpat === "yes";
		if (result.status === "us") {
			action.textContent = "Before January 5, 2027, prepare proof of citizenship/LPR status, corporate formation, or qualifying property and financial records for broker verification. Ask your broker to confirm the required declaration on CBP Forms 3461/7501 and that your importer records are current.";
			if (result.needsReview) {
				action.textContent += " Your ownership answer is split or unclear; ask the broker to review that issue even if the property test is met.";
			}
		} else if (result.status === "foreign") {
			const validationNote = importerCtpat || brokerCtpat
				? "Your answers indicate at least one CTPAT validation; confirm the qualifying importer/broker arrangement with your broker."
				: "Your answers do not confirm either CTPAT-validation route. Do not assume pending validation provides interim relief; have your broker verify the requirement.";
			action.textContent = `Before January 5, 2027, confirm that you either hold CTPAT validation directly or use a CTPAT-validated licensed customs broker to make entry. ${validationNote} Review the Form 7501 IOR, power-of-attorney arrangement, and current Form 5106/importer records with your broker.`;
		} else {
			action.textContent = "Have a licensed customs broker review the split ownership calculation, property/title and financial records, Form 7501 IOR, power-of-attorney arrangement, and current Form 5106/importer records. If classified as a Foreign IOR, verify CTPAT requirements before January 5, 2027; do not assume pending validation provides interim relief.";
		}

		const summaryNames = [
			["importerType", "Importer type"],
			["individualStatus", "Individual citizenship/LPR"],
			["organizedInUs", "Organized under U.S. law"],
			["locatedInUs", "Physically located in U.S."],
			["ownershipTest", "Beneficial ownership test"],
			["propertyTest", "U.S. real property test"],
			["form7501Ior", "CBP Form 7501 IOR"],
			["importerCtpat", "Importer CTPAT-validated"],
			["brokerCtpat", "Broker CTPAT-validated"],
		].filter(([name]) => answers[name]);
		summary.replaceChildren();
		summaryNames.forEach(([name, label]) => {
			const term = document.createElement("dt");
			const value = document.createElement("dd");
			term.textContent = label;
			value.textContent = getValueLabel(name, answers[name]);
			summary.append(term, value);
		});

		if (result.status === "us") {
			cta.innerHTML = '<h3>Explore your next step</h3><p>Eligible for a U.S. IOR status indication? Check whether re-exported or returned goods may qualify for duty recovery.</p><a class="button button-rounded" href="TDR-Duty-Drawback-in-the-US.html">Explore U.S. Duty Drawback</a> <a class="button button-rounded button-light" href="TDR-american-goods-returned-AGR.html">Explore American Goods Returned (AGR)</a>';
		} else if (result.status === "foreign") {
			cta.innerHTML = '<h3>Shipping to the U.S. as a Foreign IOR?</h3><p>Talk to TDR Consulting about compliant returns, broker arrangements, and potential duty recovery.</p><a class="button button-rounded" href="consulting.html">Talk to TDR Consulting</a> <a class="button button-rounded button-light" href="duty-refund-questionnaire-US.html">Request a U.S. duty refund analysis</a>';
		} else {
			cta.innerHTML = '<h3>Get help resolving your edge case</h3><p>Have a licensed customs broker review your ownership calculation, property records, and Form 7501 setup.</p><a class="button button-rounded" href="consulting.html">Book a call with TDR Consulting</a> <a class="button button-rounded button-light" href="duty-refund-questionnaire-US.html">Request a U.S. duty refund analysis</a>';
		}

		form.hidden = true;
		results.hidden = false;
		results.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	const createSummaryText = () => [
		document.getElementById("resultTitle").textContent,
		document.getElementById("resultDescription").textContent,
		"",
		"Broker discussion summary",
		...Array.from(document.querySelectorAll("#answerSummary dt")).flatMap((term) => {
			const value = term.nextElementSibling;
			return [`${term.textContent}: ${value.textContent}`];
		}),
		"",
		document.getElementById("resultAction").textContent,
		"",
		"Prepared in your browser. Effective date referenced: January 5, 2027.",
		"This preliminary self-check is not legal advice or a CBP determination. Final determinations rest with CBP.",
	].join("\n");

	form.addEventListener("change", (event) => {
		if (event.target.name === "importerType") {
			document.getElementById("individualQuestion").hidden = event.target.value !== "individual";
			clearAnswers([
				"individualStatus",
				"organizedInUs",
				"locatedInUs",
				"ownershipTest",
				"propertyTest",
				"form7501Ior",
				"importerCtpat",
				"brokerCtpat",
			]);
			event.target.checked = true;
		}
		errorMessage.hidden = true;
	});

	nextButton.addEventListener("click", () => {
		if (!selectedStepIsValid()) {
			errorMessage.hidden = false;
			return;
		}
		rememberStep();
		if (currentStep === "type") {
			showStep(answers.importerType === "individual" ? "filing" : "organization");
		} else if (currentStep === "organization") {
			if (answers.organizedInUs === "yes" && answers.locatedInUs === "yes") {
				showStep("qualification");
			} else {
				clearAnswers(["ownershipTest", "propertyTest"]);
				showStep("filing");
			}
		} else if (currentStep === "qualification") {
			showStep("filing");
		} else {
			buildSummary(determineResult());
		}
	});

	backButton.addEventListener("click", () => {
		rememberStep();
		if (currentStep === "filing") {
			if (answers.importerType === "individual") showStep("type");
			else if (answers.organizedInUs !== "yes" || answers.locatedInUs !== "yes") showStep("organization");
			else showStep("qualification");
		} else if (currentStep === "qualification") {
			showStep("organization");
		} else {
			showStep("type");
		}
	});

	document.getElementById("downloadButton").addEventListener("click", () => {
		const blob = new Blob([createSummaryText()], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "us-ior-self-check-summary.txt";
		link.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 0);
	});

	shareResultButton.addEventListener("click", () => {
		try {
			window.sessionStorage.setItem(shareStorageKey, createSummaryText());
		} catch (error) {
			console.error("Unable to prepare the IOR assessment for sharing.", error);
			shareResultError.textContent = "Your browser could not prepare the assessment for sharing. You can download the summary and paste it into the contact form instead.";
			shareResultError.hidden = false;
			return;
		}
		window.location.href = "contact-request.html";
	});

	document.getElementById("printButton").addEventListener("click", () => {
		document.body.classList.add("printing-summary");
		window.print();
	});
	window.addEventListener("afterprint", () => document.body.classList.remove("printing-summary"));

	document.getElementById("restartButton").addEventListener("click", () => {
		form.reset();
		Object.keys(answers).forEach((key) => delete answers[key]);
		document.getElementById("individualQuestion").hidden = true;
		showStep("type");
		form.scrollIntoView({ behavior: "smooth", block: "start" });
	});

	showStep("type");
})();
