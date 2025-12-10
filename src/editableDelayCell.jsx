/**
 * SPDX-FileCopyrightText: (c) 2000 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import DelayService from '../services/delayService'; 

const fdsCellRenderer = ({ value }) => {
	
	const delayId = value;

	const element = document.createElement('div');
	element.className = "d-flex";

	const inputField = document.createElement('input');
	inputField.className = 'form-control';
	inputField.value = ''
	inputField.type = 'number';
	element.appendChild(inputField);

	const updatedBadgeContainer = document.createElement('span');
	updatedBadgeContainer.className = 'badge badge-success';
	element.appendChild(updatedBadgeContainer);

	DelayService.getDelay(delayId).then(response => {

		inputField.value = response.delayTimeMinutes;

		inputField.addEventListener('change', (event) => {

			DelayService.updateDelayMinutes(delayId, event.target.value).then(() => {

				const updatedBadge = document.createElement('span');
				updatedBadge.className = 'badge-item badge-item-expand';
				updatedBadge.innerHTML = '&#10003;';
				updatedBadgeContainer.appendChild(updatedBadge);

			});
		});

	}).catch(error => {

		console.log(error);

	});

	return element;
};

export default fdsCellRenderer;