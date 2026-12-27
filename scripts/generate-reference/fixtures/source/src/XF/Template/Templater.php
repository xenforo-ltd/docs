<?php

namespace XF\Template;

class Templater
{
	protected $defaultFilters = [
		'raw' => 'filterRaw',
	];

	protected $defaultFunctions = [
		'anon_referer' => 'fnAnonReferer',
		'date'         => 'fnDate',
		'empty'        => 'fnEmpty',
		'reactions_content' => 'fnReactionsContent',
	];

	/**
	 * @deprecated use a rel attribute instead
	 */
	public function fnAnonReferer($templater, &$escape, $url)
	{
		return $url;
	}

	/**
	 * Formats a date.
	 *
	 * @param int $date
	 *
	 * @return string
	 */
	public function fnDate($templater, &$escape, $date, $format = null)
	{
		return $date;
	}

	public function fnEmpty($templater, &$escape, $value)
	{
		return empty($value);
	}

	public function filterRaw($templater, $value, &$escape, ...$args)
	{
		return $value;
	}
}
