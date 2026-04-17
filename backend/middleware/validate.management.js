const { FailureResponse } = require('../models/response/globalResponse')
const { fetchRequiredMyPeeguUsersPermissions, fetchAppFeatureList } = require('../routes/myPeeguAdmin-portel/myPeeguFunctions')
const logger = require('../utility/logger')

const isPocUser = (req) => req?.user?.permissions?.includes(globalConstants.POC)

const pocSchoolWhitelist = new Set(['/listschool', '/viewallschool'])
const pocClassroomWhitelist = new Set(['/listclassForStudents', '/listsections'])
const pocStudentWhitelist = new Set(['/liststudents', '/viewallstudents'])

module.exports.viewSchool = function (req, res, next) {
	try {
		if (isPocUser(req)) {
			if (pocSchoolWhitelist.has(req.path)) {
				return next()
			}
			return res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
		let result = req.user.appFeatures.SchoolManagement.includes(globalConstants.actions.view)
		if (result === true) {
			next()
		} else {
			res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
	} catch (exception) {
		logger.error(exception)
		next(exception)
	}
}

module.exports.viewClassroom = function (req, res, next) {
	try {
		if (isPocUser(req)) {
			if (pocClassroomWhitelist.has(req.path)) {
				return next()
			}
			return res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
		let result = req.user.appFeatures.ClassroomManagement.includes(globalConstants.actions.view)
		if (result === true) {
			next()
		} else {
			res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
	} catch (exception) {
		logger.error(exception)
		next(exception)
	}
}

module.exports.viewStudents = function (req, res, next) {
	try {
		if (isPocUser(req)) {
			if (pocStudentWhitelist.has(req.path)) {
				return next()
			}
			return res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
		let result = req?.user?.appFeatures?.StudentManagement?.includes(globalConstants.actions.view)
		if (result === true) {
			next()
		} else {
			res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
		}
	} catch (exception) {
		logger.error(exception)
		next(exception)
	}
}

module.exports.viewSelfAssessmentBaseline = function (req, res, next) {
	try {
		if (isPocUser(req)) {
			return next()
		}
		return res.status(400).json(new FailureResponse(globalConstants.messages.notAuthorised))
	} catch (exception) {
		logger.error(exception)
		next(exception)
	}
}
