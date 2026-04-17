import { Box, Card, Typography } from '@mui/material'
import { typographyConstants } from '../../resources/theme/typographyConstants'

const SelfAssessmentBaseline = () => {
	return (
		<Box sx={{ width: '100%' }}>
			<Card
				sx={{
					padding: '24px',
					borderRadius: '12px',
					border: '1px solid #E2E8F0',
				}}
			>
				<Typography variant={typographyConstants.h4} sx={{ fontWeight: 600 }}>
					Self Assessment Baseline
				</Typography>
				<Typography sx={{ marginTop: '8px', color: '#64748B' }}>
					This page is enabled for POC role. Content will be added in next iteration.
				</Typography>
			</Card>
		</Box>
	)
}

export default SelfAssessmentBaseline
