/**
 * SPDX-FileCopyrightText: (c) 2000 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import DelayService from '../services/delayService'; 

const fdsCellRenderer = ({ value }) => {
	
	const delayERC = value;

	const element = document.createElement('div');
	element.className = "d-flex";

	const selectField = document.createElement('select');
	selectField.className = 'form-control';

	DelayService.getReasons().then(response => {

		const items = response.items;
		items.forEach(item => {

			const optionField = document.createElement('option');
			optionField.value = item.key;
			optionField.innerHTML = item.name;
			selectField.appendChild(optionField)

		});

		element.appendChild(selectField);

		const updatedBadgeContainer = document.createElement('span');
		updatedBadgeContainer.className = 'badge badge-success';
		element.appendChild(updatedBadgeContainer);

		DelayService.getDelayByERC(delayERC).then(response => {

			selectField.value = response.reason.key;

			selectField.addEventListener('change', (event) => {

				DelayService.updateDelayReasonByERC(delayERC, event.target.value).then(() => {

					const updatedBadge = document.createElement('span');
					updatedBadge.className = 'badge-item badge-item-expand';
					updatedBadge.innerHTML = '&#10003;';
					updatedBadgeContainer.appendChild(updatedBadge);

				});
			});

		}).catch(error => {

			console.log(error);

		});

	});

	return element;
};

export default fdsCellRenderer;