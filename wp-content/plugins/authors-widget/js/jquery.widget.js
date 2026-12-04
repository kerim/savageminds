/**
	Authors Widget Utility
   
    Copyright 2013  zourbuth.com  (email : zourbuth@gmail.com)

    This program is free software; you can redistribute it and/or modify
    it under the terms of the GNU General Public License, version 2, as 
    published by the Free Software Foundation.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program; if not, write to the Free Software
    Foundation, Inc., 51 Franklin St, Fifth Floor, Boston, MA  02110-1301  USA
**/

jQuery(document).ready(function($){

	$(".aw-link").live("click", function(){

	});
	
	$('.aDescription').each( function() {
		if ( $(this).text() ) {
			var hide = $(this).text().substring(100);
			var all = $(this).text().substring(0, 100);

			if ( $(this).text().length > 100 ) {
				$(this)
					.html(all + ('<span>' + hide + '</span>'))
					.append('... <a href="#" id="read-more" title="Read More">more</a>')
					.click(function() {
						$(this).find('span').toggle();
						$(this).find('a:last').hide();
						return false;
					});

				$('span', this).hide();
			}
		}
	});
	
	// Toggle Box
	$('ul.aw-tabs').each(function(){
		$('li', this).eq(0).addClass('active');
		$('li', this).click( function(){
			var liIndex = $(this).index(),
			tabContent	= $(this).parents("ul").next(),
			widget_id = $(this).closest(".zframe-authors").attr("data-id");

			$(this).siblings("li").removeClass('active');
			$(this).addClass('active');

			$(tabContent).children("li").hide();
			$(tabContent).children("li:eq("+liIndex+")").fadeIn();
			
			var author = $("a", this).attr("data-author"), 
			cont = tabContent.find("li:eq("+liIndex+")"),
			type = $("a", this).attr("data-type"),
			load = $('<p class="aw-loading">Loading...</p>');
			cont.fadeIn();
			if( cont.is(':empty') ) {
				cont.append(load);
				$.post( authors.ajaxurl, { action: authors.action, widget: widget_id, author: author, type: type, nonce : authors.nonce }, function(data){
					load.remove();
					cont.append(data);
				});
			};
			return false;			
		});
	});
	
	$('ul.aw-tabs-content').each(function(){
		$(this).children("li:eq(0)").show();
	});
});