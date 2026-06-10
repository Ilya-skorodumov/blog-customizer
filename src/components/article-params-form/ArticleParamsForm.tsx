import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { useEffect, useRef, useState } from 'react';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import clsx from 'clsx';

interface ArticleParamsFormProps {
	// Текущее глобальное состояние страницы
	currentSettings: ArticleStateType;
	// Функция для обновления этого состояния
	onSettingsChange: (newSettings: ArticleStateType) => void;
}

export const ArticleParamsForm = ({
	currentSettings,
	onSettingsChange,
}: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	const [localState, setLocalState] =
		useState<ArticleStateType>(currentSettings);

	const sidebarRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setIsOpen(false);
			}
		};

		const handleClickOutside = (event: MouseEvent) => {
			if (
				sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		window.addEventListener('mousedown', handleClickOutside);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			window.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen]);
	return (
		<>
			<ArrowButton
				isOpen={isOpen}
				onClick={() => {
					if (isOpen) {
						setIsOpen(false);
					} else {
						setIsOpen(true);
					}
				}}
			/>
			<aside
				ref={sidebarRef}
				className={clsx(styles.container, { [styles.container_open]: isOpen })}
				onSubmit={(e) => {
					e.preventDefault();
					onSettingsChange(localState);
				}}
				onReset={() => {
					setLocalState(defaultArticleState);
					onSettingsChange(defaultArticleState);
					setIsOpen(false);
				}}>
				<form className={clsx(styles.form)}>
					<Text as='h2' size={31} weight={800} uppercase>
						задайте параметры
					</Text>
					<Select
						selected={localState.fontFamilyOption}
						options={fontFamilyOptions}
						title='шрифт'
						onChange={(selectedElement) => {
							setLocalState((prev) => ({
								...prev,
								fontFamilyOption: selectedElement,
							}));
						}}
					/>
					<RadioGroup
						name='Размер шрифта'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={localState.fontSizeOption}
						onChange={(selectedElement) =>
							setLocalState((prev) => ({
								...prev,
								fontSizeOption: selectedElement,
							}))
						}
					/>
					<Select
						selected={localState.fontColor}
						options={fontColors}
						title='Цвет шрифта'
						onChange={(selectedElement) => {
							setLocalState((prev) => ({
								...prev,
								fontColor: selectedElement,
							}));
						}}
					/>
					<Separator />
					<Select
						selected={localState.backgroundColor}
						options={backgroundColors}
						title='Цвет фона'
						onChange={(selectedElement) => {
							setLocalState((prev) => ({
								...prev,
								backgroundColor: selectedElement,
							}));
						}}
					/>
					<Select
						selected={localState.contentWidth}
						options={contentWidthArr}
						title='Ширина контента'
						onChange={(selectedElement) => {
							setLocalState((prev) => ({
								...prev,
								contentWidth: selectedElement,
							}));
						}}
					/>
					<div className={clsx(styles.bottomContainer)}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
